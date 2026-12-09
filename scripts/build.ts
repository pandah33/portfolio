// Writes the static site to dist/. Run: npm run build
import { mkdirSync, writeFileSync, copyFileSync, rmSync } from "node:fs";
import { execSync } from "node:child_process";
import { join } from "node:path";
import { ARTICLES } from "../content/pages.ts";
import { frontPage, articlePage, colophonPage, notFound, type Edition } from "../src/render.ts";

export function edition(): Edition {
  // Reproducible builds: SOURCE_DATE_EPOCH wins, then the last commit, then now.
  let commit = "unreleased";
  let date = new Date();
  try {
    commit = execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    date = new Date(Number(execSync("git log -1 --format=%ct", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim()) * 1000);
  } catch { /* not a git checkout */ }
  if (process.env.SOURCE_DATE_EPOCH) date = new Date(Number(process.env.SOURCE_DATE_EPOCH) * 1000);
  return { date, commit };
}

export function pages(e: Edition): Record<string, string> {
  const out: Record<string, string> = { "index.html": frontPage(e), "colophon/index.html": colophonPage(e), "404.html": notFound(e) };
  for (const a of ARTICLES) out[`${a.slug}/index.html`] = articlePage(a, e);
  return out;
}

export function build(dir = "dist"): string[] {
  rmSync(dir, { recursive: true, force: true });
  const files = pages(edition());
  for (const [path, html] of Object.entries(files)) {
    mkdirSync(join(dir, path, ".."), { recursive: true });
    writeFileSync(join(dir, path), html);
  }
  copyFileSync("src/styles.css", join(dir, "styles.css"));
  copyFileSync("public/favicon.svg", join(dir, "favicon.svg"));
  return Object.keys(files);
}

if (import.meta.url === `file://${process.argv[1]}`) console.log(`built ${build().length} pages into dist/`);
