# CLAUDE.md — The Product Gazette (portfolio)

> This project uses **[ai-dev-harness](https://github.com/pandah33/ai-dev-harness)**.
> Process rules (specs, builder and judge agents, git workflow, public hygiene, evals, model routing)
> come from the plugin. This file holds only what is specific to this site.
> Living state, decisions and next steps: `CONTEXT.md`.

## What
Yann Bienia's portfolio: a one-page profile (hero, key figures, experience, how I work; side projects to come). Audience: recruiters and hiring
managers for Head of Product / AI PM roles. Static HTML, no runtime JavaScript.

## Stack
TypeScript templates run directly by Node 22 (type stripping) → `dist/`. No framework, no runtime
dependencies. Dev dependencies: TypeScript and Node types only.

## Commands
| Step | Command | In CI |
|------|---------|-------|
| Install | `npm ci` | yes |
| Build | `npm run build` | yes |
| Type-check | `npm run typecheck` | yes |
| Tests | `npm test` (builds first, then checks the HTML) | yes |
| Preview | `npm run preview` (serves `dist/` on port 4321) | — |
| Public check | `node <harness>/scripts/check-public.mjs --all` | yes |

## Invariants (never break)
- **No invented numbers.** Every figure in visible text is registered in `content/facts.ts` with
  its source. Tests fail on any unregistered number.
- **Wording follows the CV of 2026-12-11.** "Since I became Head of Product" rather than "since May 2024" for the 6×; the value-per-user move was the company's decision, Yann led the product rebuild around it.
- **Public wording rules** (from the owner): no crypto jargon (say "digital tokens", "wallet where
  users own their keys"); no active-user numbers from employers ("2M+ account base" for the wallet migration is allowed, owner 2026-12-14; never "users"); "a product team of up to 4 PMs", "8 PMs hired,
  onboarded & coached" (CV 2026 wording) — never "team of 8 PMs"; don't claim to have led the AI factory alone or to manage
  engineers; the poker app is strategy training with no real money.
- **No runtime JavaScript, no tracking.**
- **Text sounds like Yann wrote it**: plain, first person where it fits, no hype words.

## Map
| Path | Purpose |
|------|---------|
| `content/facts.ts` | Every figure on the site, with its source |
| `content/pages.ts` | Page text (hero, figures, roles, how I work, footer) |
| `src/render.ts` | HTML templates |
| `src/styles.css` | One stylesheet: screen, night edition, print |
| `scripts/build.ts` | Writes `dist/` |
| `tests/` | Build, numbers, wording, accessibility checks |
| `specs/` | Feature specs |

## Models
Model ceiling: opus (see the harness `rules/50-model-routing.md`).
