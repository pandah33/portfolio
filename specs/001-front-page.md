---
id: 001
title: The Product Gazette — front page, project pages, colophon
status: approved   # by the owner's standing delegation (2026-12-04); design direction A picked by the owner
risk: normal
owner: Yann
branch: feat/gazette-v1
---

## Problem
Recruiters for Head of Product / AI PM roles need to see, in two minutes, that Yann leads product
teams and builds with AI himself. The design canvas settled on an editorial direction: a newspaper
front page ("The Product Gazette").

## Outcome
A static site, readable on a phone, where every figure is real and checked by a test, and where
the AI work (harness, judges, evals) is shown with real evidence rather than claims.

## Acceptance criteria
- [ ] AC1 — Front page (`/`): masthead, lead story on the harness, "Corrections & clarifications" box with real judge catches each linked to its PR, career stories, "By the numbers", project sections, classifieds (contact). → verified by a build test on the HTML.
- [ ] AC2 — One article page per project (`/harness/`, `/snapo/`, `/fitness-coach/`) with headline, standfirst, body, a "The record" sidebar of figures and a link to the code. → build test.
- [ ] AC3 — Colophon (`/colophon/`) explains how the site is built and checked. → build test.
- [ ] AC4 — No invented numbers: every number in visible text is either a date or a figure registered in `content/facts.ts` with its source; the test fails on any other number. → unit test.
- [ ] AC5 — Public rules: no crypto jargon from the banned list, no user numbers, no "team of 8 PMs", contact placeholders only until the owner gives real links. → unit test on the built HTML.
- [ ] AC6 — Works at 390 px without horizontal scroll; text contrast ≥ 4.5:1 (light and dark); skip link, landmarks, one h1 per page, visible focus. → contrast unit test + headless browser check.
- [ ] AC7 — Prints as a clean newspaper page (print stylesheet) and has a night edition (dark mode). → headless browser screenshots.
- [ ] AC8 — No runtime JavaScript and no third-party tracking; fonts are the only external request. → build test.

## Out of scope
- Deployment (publishing = owner's decision), custom domain, analytics.
- Real LinkedIn URL and email (placeholders until the owner provides them).
- Back issues / edition archive (follow-up).

## Approach
Zero-dependency static build: TypeScript templates run by Node (type stripping) write `dist/`.
No framework: the pages are text, and a framework would add weight and nothing else. Content lives
in `content/` so text changes never touch layout code.

## Risks / trade-offs
- Blackletter masthead is decorative only; the accessible name is in plain text.
- Google Fonts is an external request; self-hosting is a follow-up if needed.

## Follow-ups
- Back issues: one edition per release, generated from merged PRs.
