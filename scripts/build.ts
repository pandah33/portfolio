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

/** For previews on hosts without directory indexes: relative links ending in index.html. */
export function relativize(html: string, path: string): string {
  const up = "../".repeat(path.split("/").length - 1);
  return html.replace(/(href)="\/([^"]*)"/g, (_m, attr, target: string) => `${attr}="${up}${target === "" || target.endsWith("/") ? `${target}index.html` : target}"`);
}

export function build(dir = "dist", relative = false): string[] {
  rmSync(dir, { recursive: true, force: true });
  const files = pages(edition());
  for (const [path, html] of Object.entries(files)) {
    mkdirSync(join(dir, path, ".."), { recursive: true });
    writeFileSync(join(dir, path), relative ? relativize(html, path) : html);
  }
  copyFileSync("src/styles.css", join(dir, "styles.css"));
  copyFileSync("public/favicon.svg", join(dir, "favicon.svg"));
  return Object.keys(files);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const relative = process.argv.includes("--relative");
  const dir = relative ? "dist-preview" : "dist";
  console.log(`built ${build(dir, relative).length} pages into ${dir}/`);
}
