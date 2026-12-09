// HTML templates. Every string from content goes through esc(); markup lives only here.
import { fact } from "../content/facts.ts";
import { SITE, FRONT, ARTICLES, CORRECTIONS, COLOPHON, LINKS, type Article } from "../content/pages.ts";

export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export interface Edition { date: Date; commit: string }

const ROMAN = (n: number) => {
  const map: [number, string][] = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  let out = "";
  for (const [v, r] of map) while (n >= v) { out += r; n -= v; }
  return out;
};
const longDate = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Madrid" });

function contact(): string {
  const items = [
    SITE.linkedin ? `<a href="${esc(SITE.linkedin)}">LinkedIn</a>` : `<span class="placeholder">LinkedIn — link coming</span>`,
    SITE.email ? `<a href="mailto:${esc(SITE.email)}">Email</a>` : `<span class="placeholder">Email — address coming</span>`,
    `<a href="${SITE.github}">github.com/pandah33</a>`,
  ];
  return items.join("");
}

function layout(opts: { title: string; description: string; path: string; edition: Edition; body: string; current: string }): string {
  const nav = [["/", "Front page"], ["/harness/", "Technology"], ["/snapo/", "Games"], ["/fitness-coach/", "Health"], ["/colophon/", "Colophon"]]
    .map(([href, label]) => `<a href="${href}"${href === opts.current ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(opts.title)}</title>
<meta name="description" content="${esc(opts.description)}">
<meta name="color-scheme" content="light dark">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=UnifrakturCook:wght@700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,800;1,8..60,400&family=IBM+Plex+Sans+Condensed:wght@500;600&display=swap">
<link rel="stylesheet" href="/styles.css">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
</head>
<body>
<a class="skip" href="#main">Skip to the paper</a>
<div class="paper">
<div class="dateline">
<span>${SITE.city} · <time datetime="${opts.edition.date.toISOString().slice(0, 10)}">${longDate(opts.edition.date)}</time></span>
<span>Vol. ${ROMAN(9)} · ${fact("yearsInProduct")} years in product · Late edition, set from commit <code class="sha">${esc(opts.edition.commit)}</code></span>
<nav aria-label="Sections">${nav}</nav>
</div>
<header class="masthead">
<p class="ear ear-left">Est. 2026<br>in ${SITE.city}</p>
<p class="title"><a href="/" aria-label="${SITE.name}, front page">${SITE.name}</a></p>
<p class="ear ear-right">Price: free<br>No cookies,<br>no trackers</p>
<p class="owner">${SITE.owner} · ${esc(SITE.employer)} · ${esc(SITE.tagline)}</p>
</header>
<main id="main">
${opts.body}
</main>
<footer class="foot" id="classifieds">
<div class="classified">
<p class="label">Classifieds · Situation wanted</p>
<p class="wanted"><strong>${esc(FRONT.wanted.split(".")[0])}.</strong>${esc(FRONT.wanted.slice(FRONT.wanted.indexOf(".") + 1))}</p>
<p class="contact">${contact()}</p>
</div>
<p class="imprint">Printed on the web. Every figure in this paper is registered with its source and checked before each edition. <a href="/colophon/">How this paper is made</a>.</p>
</footer>
</div>
</body>
</html>
`;
}

export function frontPage(edition: Edition): string {
  const body = `
<section class="lead" aria-labelledby="lead-h">
<article class="lead-story">
<p class="kicker">${esc(FRONT.kicker)}</p>
<h1 id="lead-h">${esc(FRONT.headline)}</h1>
<p class="standfirst">${esc(FRONT.standfirst)}</p>
<div class="columns">
${FRONT.lead.map((p, i) => `<p${i === 0 ? ' class="dropcap"' : ""}>${esc(p)}</p>`).join("\n")}
</div>
<blockquote class="pull"><p>${esc(FRONT.pullQuote)}</p></blockquote>
<p class="jump"><a href="/harness/">Continued in Technology: how the judges work →</a></p>
</article>
<aside class="side">
<section class="corrections" aria-labelledby="corr-h">
<h2 id="corr-h">Corrections &amp; clarifications</h2>
<p class="note">What the judges and evals caught before anything was merged</p>
<ol>
${CORRECTIONS.map((c) => `<li>${esc(c.text)} <a href="${esc(c.href)}" class="src">${esc(c.where)} PR →</a></li>`).join("\n")}
</ol>
<p class="fine">The builder in every case was an AI too. The fixes sit in open pull requests until they are merged.</p>
</section>
<figure class="flow">
<ol class="flow-steps" aria-label="How every change ships">
<li>Spec</li><li>Builder</li><li>Judges</li><li>CI</li><li class="human">Human merge</li>
</ol>
<figcaption>Fig. 1 — How every change ships.</figcaption>
</figure>
</aside>
</section>

<section class="business" aria-label="Business">
${FRONT.business.map((b) => `<article>
<p class="kicker">${esc(b.kicker)}</p>
<h2>${esc(b.title)}</h2>
<p>${esc(b.body)}</p>
</article>`).join("\n")}
<aside class="numbers" aria-labelledby="num-h">
<h2 id="num-h">By the numbers</h2>
<dl>
${FRONT.numbers.map((n) => `<div><dt>${esc(n.value)}</dt><dd>${esc(n.label)}</dd></div>`).join("\n")}
</dl>
</aside>
</section>

<section class="sections" aria-label="Projects">
${ARTICLES.slice(1).map((a) => `<article>
<p class="kicker">${esc(a.section)}</p>
<h2><a href="/${a.slug}/">${esc(a.title)}</a></h2>
<p class="dek">${esc(a.headline)}</p>
<p>${esc(a.teaser)}</p>
<p class="jump"><a href="/${a.slug}/">Read the story →</a> · <a href="${esc(a.code)}">Pull request</a></p>
</article>`).join("\n")}
<article>
<p class="kicker">${esc(FRONT.before.kicker)}</p>
<h2>${esc(FRONT.before.title)}</h2>
<p>${esc(FRONT.before.body)}</p>
</article>
</section>

<section class="index" aria-labelledby="idx-h">
<h2 id="idx-h">Inside</h2>
<ul>
${ARTICLES.map((a) => `<li><a href="/${a.slug}/"><span>${esc(a.section)}</span> ${esc(a.title)}</a></li>`).join("\n")}
<li><a href="/colophon/"><span>Colophon</span> How this paper is made</a></li>
<li><a href="#classifieds"><span>Classifieds</span> Situation wanted</a></li>
</ul>
<p class="harness-link">Built with <a href="${LINKS.harness}">ai-dev-harness</a>.</p>
</section>`;
  return layout({ title: `${SITE.owner} — ${SITE.name}`, description: FRONT.standfirst, path: "/", edition, body, current: "/" });
}

export function articlePage(a: Article, edition: Edition): string {
  const body = `
<article class="story">
<header class="story-head">
<p class="kicker">${esc(a.section)} · ${esc(a.title)}</p>
<h1>${esc(a.headline)}</h1>
<p class="standfirst">${esc(a.standfirst)}</p>
<p class="byline">By ${SITE.owner} · <span class="status">${esc(a.status)}</span></p>
</header>
<div class="story-grid">
<div class="story-body">
${a.body.map((s, i) => `${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}
${s.paragraphs.map((p, j) => `<p${i === 0 && j === 0 ? ' class="dropcap"' : ""}>${esc(p)}</p>`).join("\n")}`).join("\n")}
<p class="jump"><a href="${esc(a.code)}">Read the pull request →</a></p>
</div>
<aside class="record" aria-labelledby="rec-h">
<h2 id="rec-h">The record</h2>
<dl>
${a.record.map((r) => `<div><dt>${esc(r.value)}</dt><dd>${esc(r.label)}</dd></div>`).join("\n")}
</dl>
<p class="fine">Each figure comes from a command run on the code in the linked pull request, which is open until merged; sources in <code>content/facts.ts</code>.</p>
</aside>
</div>
${a.letters ? `<section class="letters" aria-labelledby="let-h">
<h2 id="let-h">Letters from the judges</h2>
<p class="note">Excerpts from the judges' review reports, lightly trimmed. The fixes are in the pull requests.</p>
<div class="letter-grid">
${a.letters.map((l) => `<blockquote><p>${esc(l.text)}</p><footer>— ${esc(l.from)}</footer></blockquote>`).join("\n")}
</div>
</section>` : ""}
</article>`;
  return layout({ title: `${a.title} — ${SITE.name}`, description: a.standfirst, path: `/${a.slug}/`, edition, body, current: `/${a.slug}/` });
}

export function colophonPage(edition: Edition): string {
  const body = `
<article class="story narrow">
<header class="story-head">
<p class="kicker">Colophon</p>
<h1>${esc(COLOPHON.headline)}</h1>
</header>
${COLOPHON.paragraphs.map((p, i) => `<p${i === 0 ? ' class="dropcap"' : ""}>${esc(p)}</p>`).join("\n")}
<p class="jump"><a href="${LINKS.harness}">The harness →</a></p>
</article>`;
  return layout({ title: `Colophon — ${SITE.name}`, description: COLOPHON.paragraphs[0], path: "/colophon/", edition, body, current: "/colophon/" });
}

export function notFound(edition: Edition): string {
  return layout({ title: `Page not found — ${SITE.name}`, description: "Page not found", path: "/404", edition, current: "", body: `
<article class="story narrow"><header class="story-head"><p class="kicker">Stop press</p><h1>This page was pulled from the edition</h1></header>
<p><a href="/">Back to the front page →</a></p></article>` });
}
