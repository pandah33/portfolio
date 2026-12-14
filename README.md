# Portfolio

Yann Bienia's portfolio: a one-page profile for recruiters (experience, key figures, how I work). Side projects come next.

- Static HTML and one stylesheet, written by TypeScript templates. No JavaScript on the page, no tracking.
- Every figure on the site is registered with its source in `content/facts.ts`; a test fails on any number that isn't.
- Built with [ai-dev-harness](https://github.com/pandah33/ai-dev-harness): specs, a builder agent, independent judges, and a human who merges.

```bash
npm ci
npm test        # builds the pages and checks numbers, wording, structure, contrast
npm run build   # writes dist/
npm run preview # http://localhost:4321
```

Requires Node 22.6 or later (TypeScript runs directly).
