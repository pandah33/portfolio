import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pages } from "../scripts/build.ts";
import { FACTS } from "../content/facts.ts";
import { CORRECTIONS, ARTICLES } from "../content/pages.ts";

const EDITION = { date: new Date("2026-12-09T12:00:00Z"), commit: "abc1234" };
const SITE = pages(EDITION);

/** Visible text: no tags, scripts, styles, attributes or the commit hash. */
function visibleText(html: string): string {
  return html
    .replace(/<head>[\s\S]*?<\/head>/, " ")
    .replace(/<code class="sha">[\s\S]*?<\/code>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/\s+/g, " ");
}

const MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December";
/** Numbers that are dates (years, "9 December", "May 2024") or labels ("Fig. 1", "PR #8") are not figures. */
function stripNonFigures(t: string): string {
  return t
    .replace(new RegExp(`\\b\\d{1,2} (${MONTHS})\\b`, "g"), " ")
    .replace(/\b(19|20)\d{2}\b/g, " ")
    .replace(/\bFig\. \d+\b/g, " ")
    .replace(/#\d+/g, " ");
}

test("AC4: every number in visible text is a registered fact", () => {
  const allowed = new Set(Object.values(FACTS).flatMap((f) => [f.value, f.value.replace(/[×%]|th$/g, "")]));
  for (const [path, html] of Object.entries(SITE)) {
    const text = stripNonFigures(visibleText(html));
    for (const m of text.matchAll(/(?<![A-Za-z\d])\d+(?:[.,]\d+)*(?:×|%|th)?/g)) {
      assert.ok(allowed.has(m[0]) || allowed.has(m[0].replace(/[×%]|th$/g, "")), `${path}: unregistered number "${m[0]}" in …${text.slice(Math.max(0, (m.index ?? 0) - 40), (m.index ?? 0) + 20)}…`);
    }
  }
});

test("AC4: the number check fails on an invented figure", () => {
  const text = stripNonFigures(visibleText("<p>We grew revenue 37% in 3 months, on 9 December 2026.</p>"));
  const found = [...text.matchAll(/(?<![A-Za-z\d])\d+(?:[.,]\d+)*(?:×|%|th)?/g)].map((m) => m[0]);
  assert.deepEqual(found, ["37%", "3"]);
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
    /team of \d+ PMs/i, /\b(MAU|monthly active|active users|million users)\b/i, /led the AI factory/i, /\breal[- ]money (games?|play)\b/i, /\bgambl/i,
    /\b(revolutionary|cutting-edge|game-?changer|synerg|leverag(e|ing)|passionate|rockstar|ninja)\b/i];
  for (const [path, html] of Object.entries(SITE)) {
    const t = visibleText(html);
    for (const re of banned) assert.doesNotMatch(t, re, `${path}: ${re}`);
  }
  assert.match(visibleText(SITE["index.html"]), /No real money/);
});

test("AC1–AC3: pages and their parts", () => {
  const front = SITE["index.html"];
  for (const part of ["The Product Gazette", "Corrections &amp; clarifications", "By the numbers", "Situation wanted", "Fig. 1"]) assert.ok(front.includes(part), part);
  for (const c of CORRECTIONS) assert.ok(front.includes(c.href), c.href);
  for (const a of ARTICLES) {
    const html = SITE[`${a.slug}/index.html`];
    assert.ok(html, a.slug);
    assert.ok(html.includes("The record") && html.includes(a.code), a.slug);
  }
  assert.ok(SITE["colophon/index.html"].includes("How this paper is made"));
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
    const external = [...hosts].filter((h) => !/^(fonts\.googleapis\.com|fonts\.gstatic\.com|github\.com)$/.test(h));
    assert.deepEqual(external, [], path);
    const loaded = [...html.matchAll(/<(?:link|img|iframe)[^>]+(?:src|href)="https?:\/\/([^/"]+)/g)].map((m) => m[1]).filter((h) => !h.startsWith("fonts."));
    assert.deepEqual(loaded, [], `${path}: only fonts are loaded from outside`);
  }
});

test("contact links are placeholders until the owner provides them", () => {
  const front = SITE["index.html"];
  assert.doesNotMatch(front, /mailto:|linkedin\.com/);
  assert.match(front, /link coming/);
});

// WCAG contrast for each text/background pair, in the day and night editions.
function lum(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

test("AC6: text contrast ≥ 4.5:1 in day and night editions", () => {
  const css = readFileSync("src/styles.css", "utf8");
  const day = css.slice(0, css.indexOf("@media (prefers-color-scheme: dark)"));
  const night = css.slice(css.indexOf("@media (prefers-color-scheme: dark)"));
  const v = (block: string, name: string) => block.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, "i"))![1];
  for (const block of [day, night]) {
    for (const fg of ["ink", "red", "muted"]) assert.ok(ratio(v(block, fg), v(block, "paper")) >= 4.5, `${fg}: ${ratio(v(block, fg), v(block, "paper")).toFixed(2)}`);
    assert.ok(ratio(v(block, "paper"), v(block, "ink")) >= 4.5);
  }
  assert.ok(ratio("#ffffff", v(day, "red")) >= 4.5, "white on red (human merge)");
  assert.ok(ratio("#15140f", v(night, "red")) >= 4.5, "dark on red (night)");
});
