---
id: 002
title: Profile home page (replaces the newspaper front page)
status: in-review
risk: normal
owner: Yann
branch: redesign/profile-homepage
---

## Problem
The owner found the newspaper v1 weak: recruiters should see who Yann is, his level and his experience
first. The side projects behind the articles are not online yet.

## Outcome
One page, readable in two minutes, built from the design the owner approved on 2026-12-14
(canvas "Portfolio Yann, nouvelle page d'accueil"): hero, three key figures, experience, how I work,
a side-projects placeholder and a contact footer.

## Acceptance criteria
- [x] AC1 — Home page has hero, key figures (9+, 6×, 8), experience (3 roles), how I work (4 cards), side projects placeholder, LinkedIn and GitHub contact. → build test.
- [x] AC2 — Wording matches the CV of 2026-12-11 and the owner's edits of 2026-12-14 (2M+ account base, "since I became Head of Product", "I led the product rebuild"). → wording test + review.
- [x] AC3 — Every figure is registered in `content/facts.ts`. → number test (now accepts `+` and `M+` suffixes).
- [x] AC4 — No horizontal scroll at 390 px; contrast ≥ 4.5:1 in light and dark; one h1, skip link, landmarks. → tests + headless check.
- [x] AC5 — No runtime JavaScript, no trackers. → build test.

## Out of scope
- Side project pages (next: Snapo). Deployment and domain.

## Follow-ups
- Société Générale dates. Bring back project pages one by one once each is online.
