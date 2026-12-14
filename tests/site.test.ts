import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pages } from "../scripts/build.ts";
import { FACTS, type Fact } from "../content/facts.ts";
import { ROLES, HOW, PROJECTS } from "../content/pages.ts";

const EDITION = { date: new Date("2026-12-09T12:00:00Z"), commit: "abc1234" };
const SITE = pages(EDITION);

/** Text a reader can see or hear: body text plus title, meta description, alt and aria-label. The commit hash is excluded. */
function visibleText(html: string): string {
  const attrs = [...html.matchAll(/(?:aria-label|aria-description|alt|title|content)="([^"]*)"/g)].map((m) => m[1]).filter((v) => !/^(width=|light dark|text\/)/.test(v));
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  const body = html
    .replace(/<head>[\s\S]*?<\/head>/, " ")
    .replace(/<code class="sha">[\s\S]*?<\/code>/g, " ")
    .replace(/<[^>]+>/g, " ");
  return [title, ...attrs, body].join(" ")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#39;/g, "'")
    .normalize("NFKC").replace(/\s+/g, " ");
}

const MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December";
/** Only real dates ("9 December 2026", "May 2024", "since 2024") and figure labels ("Fig. 1", "PR #8") are not figures. */
function stripNonFigures(t: string): string {
  return t
    .replace(new RegExp(`\\b(\\d{1,2} )?(${MONTHS})( \\d{4})?\\b`, "g"), " ")
    .replace(/\b(since|in|Est\.) (19|20)\d{2}\b/g, " ")
    .replace(/\bFig\. \d+\b/g, " ")
    .replace(/\bSource Serif 4\b/g, " ")
    .replace(/\bPR #\d+/g, " ");
}

/** Words with digits inside them that are names, not figures. */
const NAMES_WITH_DIGITS = new Set(["pandah33", "github.com/pandah33"]);
const NUMBER_WORDS = /\b(zero|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|billion|dozen|half|double|triple|twice)\b/gi;

const FACT_LIST: Fact[] = Object.values(FACTS);
const STOP = new Set(["the", "and", "for", "per", "led", "all", "one", "out", "with", "that", "from", "into", "same", "words", "most", "least", "about", "after", "before", "each", "every"]);
const keywords = (label: string) => label.toLowerCase().match(/[a-z]{3,}/g)!.filter((w) => !STOP.has(w)).map((w) => w.replace(/s$/, ""));

/** A figure must be followed (within the same phrase, a few words) by a whole word from its own fact's label:
 * "4 squads" passes, "4 years" or "fired 8 PMs … squads" elsewhere in the paragraph does not. */
function meaningMatches(token: string, text: string, index: number): boolean {
  const after = text.slice(index + token.length, index + token.length + 40).split(/[.;:!?(]/)[0].toLowerCase();
  const before = text.slice(Math.max(0, index - 25), index).split(/[.;:!?)]/).pop()!.toLowerCase();
  const words = new Set([...after.matchAll(/[a-z]+/g)].slice(0, 4).map((m) => m[0].replace(/s$/, "")));
  const beforeWords = new Set([...before.matchAll(/[a-z]+/g)].slice(-2).map((m) => m[0].replace(/s$/, "")));
  return FACT_LIST.some((f) => f.value.toLowerCase() === token.toLowerCase() && keywords(f.label).some((k) => words.has(k) || beforeWords.has(k)));
}

function figureProblems(html: string): string[] {
  const values = new Set(FACT_LIST.map((f) => f.value));
  const words = new Set(FACT_LIST.map((f) => f.value.toLowerCase()));
  const text = stripNonFigures(visibleText(html));
  const problems: string[] = [];
  for (const m of text.matchAll(/\S*\d\S*/g)) {
    const token = m[0].replace(/^[("'“]+|[)"'”.,;:!?…]+$/g, "");
    if (NAMES_WITH_DIGITS.has(token)) continue;
    // A figure is a number with an optional suffix; it must match a registered value exactly.
    const fig = token.match(/^(\d+(?:[.,]\d+)*)(×|%|th|\+|M\+)?$/);
    if (!fig) { problems.push(token); continue; }
    if (!values.has(token) || !meaningMatches(token, text, m.index ?? 0)) problems.push(token);
  }
  for (const m of text.matchAll(NUMBER_WORDS)) if (!words.has(m[0].toLowerCase()) || !meaningMatches(m[0], text, m.index ?? 0)) problems.push(m[0]);
  return problems;
}

test("AC4: every figure a reader sees is a registered fact, used with its own suffix", () => {
  for (const [path, html] of Object.entries(SITE)) assert.deepEqual(figureProblems(html), [], path);
});

test("AC4: the figure check catches invented, reused and disguised numbers", () => {
  const cases = ["We grew revenue 37% in 3 months.", "50% growth", "4 years", "fired 8 people", '<a title="37">x</a>', "sixty squads", "12x faster", "Q3 launch", "v2", "2000 users", "#1 app", "twelve squads", "3M+ accounts", "2M+ users",
    '<img alt="37 reviews">', '<a aria-label="up 40%">x</a>', "<title>12 wins</title>", "37 %"];
  for (const c of cases) assert.notDeepEqual(figureProblems(c), [], c);
  for (const c of ["On 9 December 2026", "since May 2024", "Fig. 1", "Snapo PR #8", "github.com/pandah33", "4 PMs in the team"]) assert.deepEqual(figureProblems(c), [], c);
});

test("every fact has a source and is used somewhere", () => {
  const all = Object.values(SITE).map(visibleText).join(" ");
  for (const [k, f] of Object.entries(FACTS)) {
    assert.ok(f.source.length > 10, `${k} needs a source`);
    assert.ok(all.includes(f.value), `${k} (${f.value}) is registered but never shown`);
  }
});

test("AC5: public wording rules", () => {
  const banned = [/\bstaking\b/i, /non-?custodial/i, /\bweb3\b/i, /fan tokens?/i, /\bcrypto/i, /\bblockchain\b/i, /\bNFTs?\b/i,
    /team of \d+ PMs/i, /\b(MAU|monthly active|active users|million users|\d+M\+? users)\b/i, /led the AI factory/i, /\breal[- ]money (games?|play)\b/i, /\bgambl/i,
    /\b(revolutionary|cutting-edge|game-?changer|synerg|leverag(e|ing)|passionate|rockstar|ninja)\b/i];
  for (const [path, html] of Object.entries(SITE)) {
    const t = visibleText(html);
    for (const re of banned) assert.doesNotMatch(t, re, `${path}: ${re}`);
  }
  for (const [path, html] of Object.entries(SITE)) assert.doesNotMatch(visibleText(html), /\b(on-?chain|DeFi|airdrops?|mint(ing)?|self-?custody)\b/i, path);
});

test("home page: hero, key figures, experience, how I work, side projects, contact", () => {
  const home = SITE["index.html"];
  for (const id of ['id="experience"', 'id="how"', 'aria-label="Key figures"']) assert.ok(home.includes(id), id);
  for (const r of ROLES) assert.ok(home.includes(r.title) && home.includes(r.company), r.title);
  for (const h of HOW) assert.ok(home.includes(h.title), h.title);
  assert.deepEqual(Object.keys(SITE).sort(), ["404.html", "index.html"]);
  assert.equal(home.includes('id="projects"'), PROJECTS.show, "side projects shown only when switched on");
});

test("role bullets are trusted markup: only <strong> and entities", () => {
  for (const r of ROLES) for (const b of r.bullets) assert.doesNotMatch(b.replace(/<\/?strong>/g, ""), /<|&(?!amp;)/, b);
});

test("AC6: structure — one h1, skip link, landmarks, lang, internal links resolve", () => {
  const paths = new Set(Object.keys(SITE).map((p) => "/" + p.replace(/index\.html$/, "")));
  for (const [path, html] of Object.entries(SITE)) {
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${path}: exactly one h1`);
    assert.ok(html.includes('<html lang="en">') && html.includes('href="#main"') && html.includes('<main id="main">') && html.includes("<nav "), path);
    for (const m of html.matchAll(/href="(\/[^"#]*)"/g)) {
      if (/\.(css|svg)$/.test(m[1])) continue;
      assert.ok(paths.has(m[1]), `${path}: broken internal link ${m[1]}`);
    }
  }
});

test("AC8: no runtime JavaScript, no trackers; fonts are the only external host", () => {
  for (const [path, html] of Object.entries(SITE)) {
    assert.doesNotMatch(html, /<script|on(click|load|error)=/i, path);
    const hosts = new Set([...html.matchAll(/(?:src|href)="https?:\/\/([^/"]+)/g)].map((m) => m[1]));
    const external = [...hosts].filter((h) => !/^(fonts\.googleapis\.com|fonts\.gstatic\.com|github\.com|www\.linkedin\.com)$/.test(h));
    assert.deepEqual(external, [], path);
    const loaded = [...html.matchAll(/<(?:link|img|iframe)[^>]+(?:src|href)="https?:\/\/([^/"]+)/g)].map((m) => m[1]).filter((h) => !h.startsWith("fonts."));
    assert.deepEqual(loaded, [], `${path}: only fonts are loaded from outside`);
  }
});

test("contact: LinkedIn only; no public email (owner's choice)", () => {
  const front = SITE["index.html"];
  assert.match(front, /href="https:\/\/www\.linkedin\.com\/in\/yann-bienia-47867ba7\/"/);
  assert.doesNotMatch(front, /mailto:/);
  assert.doesNotMatch(front, /@[a-z0-9-]+\.[a-z]{2,}|address coming/i);
});

// WCAG contrast for each text/background pair, in the day and night editions.
function lum(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

test("AC6: text contrast ≥ 4.5:1 in light and dark", () => {
  const css = readFileSync("src/styles.css", "utf8");
  const day = css.slice(0, css.indexOf("@media (prefers-color-scheme: dark)"));
  const night = css.slice(css.indexOf("@media (prefers-color-scheme: dark)"));
  const v = (block: string, name: string) => block.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, "i"))![1];
  for (const block of [day, night]) {
    for (const fg of ["ink", "accent-ink", "muted"]) assert.ok(ratio(v(block, fg), v(block, "paper")) >= 4.5, `${fg}: ${ratio(v(block, fg), v(block, "paper")).toFixed(2)}`);
    assert.ok(ratio(v(block, "muted"), v(block, "card")) >= 4.5, "muted on card");
  }
  const orange = v(day, "orange");
  assert.ok(ratio("#0e1012", orange) >= 4.5, "dark text on orange");
  assert.ok(ratio("#ff7a45", "#0e1012") >= 4.5 && ratio("#c8cad3", "#0e1012") >= 4.5, "figures band");
  assert.ok(ratio("#55585f", "#ffffff") >= 4.5, "phone labels");
  assert.ok(ratio("#0e1012", v(day, "lilac-strong")) >= 4.5, "lilac badge");
});
