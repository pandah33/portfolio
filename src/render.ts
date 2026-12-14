// HTML templates. Content strings go through esc(), except role bullets, which are trusted markup
// from content/pages.ts limited to <strong> and entities (checked by a test).
import { SITE, HERO, FIGURES, ROLES, HOW, PROJECTS, FOOTER } from "../content/pages.ts";

export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export interface Edition { date: Date; commit: string }

function layout(opts: { title: string; description: string; body: string }): string {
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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/styles.css">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
<a class="name" href="/">${esc(SITE.owner)}</a>
<nav aria-label="Main">
<a href="/#experience">Experience</a>
<a href="/#how">How I work</a>
${PROJECTS.show ? `<a href="/#projects">Side projects</a>` : ""}
<a class="pill" href="${esc(SITE.linkedin)}">LinkedIn</a>
</nav>
</header>
<main id="main">
${opts.body}
</main>
<footer class="foot">
<div class="wrap foot-row">
<p class="foot-h">${esc(FOOTER.headline)}</p>
<p class="actions">
<a class="btn dark" href="${esc(SITE.linkedin)}">LinkedIn</a>
<a class="btn line" href="${esc(SITE.github)}">GitHub</a>
</p>
</div>
</footer>
</body>
</html>
`;
}

function phone(): string {
  return `<div class="art" aria-hidden="true">
<div class="blob b1"></div><div class="blob b2"></div>
<div class="phone"><div class="screen">
<div class="notch"></div>
<p class="ph-label">${esc(HERO.phone.label)}</p>
<p class="ph-value">${esc(HERO.phone.value)}</p>
<p class="ph-label">${esc(HERO.phone.since)}</p>
<div class="bars"><div><span class="bar before"></span><span>Before</span></div><div><span class="bar today"></span><span>Today</span></div></div>
</div></div>
<p class="badge b-white">${esc(HERO.badges[0])}</p>
<p class="badge b-lilac">${esc(HERO.badges[1])}</p>
</div>`;
}

export function homePage(_e?: Edition): string {
  const body = `
<section class="hero wrap">
<div class="hero-text">
<p class="eyebrow">${esc(HERO.eyebrow)}</p>
<h1>${esc(HERO.headline)}</h1>
<p class="intro">${esc(HERO.intro)}</p>
<p class="actions"><a class="btn dark" href="#experience">See my experience</a><a class="btn line" href="${esc(SITE.linkedin)}">Get in touch</a></p>
<p class="open">${esc(HERO.open)}</p>
</div>
${phone()}
</section>

<section class="figures" aria-label="Key figures">
<dl class="wrap fig-grid">
${FIGURES.map((x) => `<div><dt>${esc(x.value)}</dt><dd>${esc(x.label)}</dd></div>`).join("\n")}
</dl>
</section>

<section id="experience" class="band" aria-labelledby="exp-h">
<div class="wrap">
<h2 id="exp-h">Experience</h2>
${ROLES.map((r) => `<article class="role">
<div class="role-head">
<h3>${esc(r.title)}</h3>
<p class="company">${esc(r.company)}</p>
<p class="dates">${esc(r.dates)}</p>
</div>
<div class="role-body">
${r.intro ? `<p>${esc(r.intro)}</p>` : ""}
${r.bullets.length ? `<ul>\n${r.bullets.map((b) => `<li>${b}</li>`).join("\n")}\n</ul>` : ""}
</div>
</article>`).join("\n")}
</div>
</section>

<section id="how" class="band lilac" aria-labelledby="how-h">
<div class="wrap">
<h2 id="how-h">How I work</h2>
<div class="cards">
${HOW.map((h) => `<div class="card"><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div>`).join("\n")}
</div>
</div>
</section>

${PROJECTS.show ? `<section id="projects" class="band" aria-labelledby="proj-h">
<div class="wrap soon">
<h2 id="proj-h">${esc(PROJECTS.title)}</h2>
<p>${esc(PROJECTS.text)}</p>
</div>
</section>` : ""}`;
  return layout({ title: SITE.title, description: SITE.description, body });
}

export function notFound(_e?: Edition): string {
  return layout({ title: `Page not found · ${SITE.owner}`, description: "Page not found", body: `
<section class="band wrap"><h1>This page doesn't exist</h1><p><a href="/">Back to the home page</a></p></section>` });
}
