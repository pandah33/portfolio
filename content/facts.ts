// Every figure that appears on the site, with where it comes from. The tests fail if the built
// pages contain a number that is not registered here (dates excepted). Keep sources checkable.

export interface Fact { value: string; label: string; source: string }

export const FACTS = {
  // Career (source: owner's "About Yann" brief, approved wording)
  yearsInProduct: { value: "9", label: "years in product", source: "About Yann: 9+ years of product experience" },
  yearsAtBank: { value: "7", label: "years at Société Générale", source: "About Yann: Société Générale (7 years)" },
  tokensMultiple: { value: "6×", label: "more digital tokens held on the platform", source: "About Yann: best data result, 6x" },
  squadsAligned: { value: "12", label: "tech squads aligned on one migration", source: "About Yann: aligned all 12 tech squads" },
  pmsCoached: { value: "8", label: "PMs hired, onboarded and coached in total", source: "CV 2026: hired, onboarded and coached 8 PMs in total" },
  squadsBuilt: { value: "4", label: "PMs at most in the product team I built and led", source: "CV 2026: built and led a product team of up to 4 PMs" },
  incidents: { value: "0", label: "incidents at launch", source: "About Yann: zero incidents" },

  // ai-dev-harness (source: commands run on the repo)
  harnessAgents: { value: "4", label: "agents: a builder and judges for spec, code and public text", source: "ls agents/ → builder, judge-code, judge-public, judge-spec" },
  harnessSkills: { value: "6", label: "skills", source: "ls skills/ → build, eval, harness-init, review, ship, spec" },
  harnessRules: { value: "6", label: "rule files", source: "ls rules/ → 00 to 50" },
  harnessTests: { value: "17", label: "tests on the harness itself", source: "npm test on ai-dev-harness → 17 pass" },
  judgeRounds: { value: "2", label: "judge rounds at most per change", source: "ai-dev-harness skills/build/SKILL.md and README: max 2 judge rounds" },

  // Snapo (source: commands and repo)
  snapoDaily: { value: "50", label: "decisions a day", source: "Snapo CLAUDE.md: 50 preflop + 50 postflop hands a day" },
  snapoPreflop: { value: "4,200", label: "preflop decisions, validated", source: "About Yann: about 4,200 decisions" },
  snapoPostflop: { value: "1,000", label: "postflop drills", source: "About Yann: 1,000 postflop drills" },
  snapoLintBefore: { value: "25", label: "lint errors before the harness", source: "Snapo PR #2: npm run lint before → 25 errors" },
  snapoTypesBefore: { value: "34", label: "type errors before the harness", source: "Snapo PR #3: tsc before → 34 errors" },
  snapoEvals: { value: "78", label: "eval cases for the AI coach", source: "Snapo evals/coach: 70 decision + 8 behaviour cases" },
  snapoUnit: { value: "21", label: "unit tests for the coach", source: "Snapo npm test → 21 pass" },
  snapoAfter: { value: "0", label: "lint and type errors after", source: "Snapo PRs #2 and #3" },

  // AI fitness coach (source: commands on the repo)
  fitnessTests: { value: "87", label: "tests", source: "ai-fitness-coach PR #5: npm test → 87 pass" },
  fitnessSafety: { value: "40", label: "risky and harmless phrasings in the safety suite", source: "evals/safety/safety.eval.json → 40 cases, 40/40" },
  fitnessIncrease: { value: "10%", label: "maximum increase in running volume per week", source: "src/core/running.ts RULES.maxWeeklyIncrease" },
  fitnessCutback: { value: "4th", label: "week lighter", source: "src/core/running.ts RULES.cutbackEvery = 4" },
  guardExampleKcal: { value: "1,500", label: "kcal figure in the judge's example", source: "ai-fitness-coach PR #4, judge round 1, finding 1" },
  // Spelled-out numbers in the text, registered like the others.
  yearsInProductWord: { value: "Nine", label: "years in product", source: "same as yearsInProduct" },
  squadsBuiltWord: { value: "four", label: "PMs in the team", source: "same as squadsBuilt" },
  incidentsWord: { value: "zero", label: "incidents", source: "same as incidents" },
} as const satisfies Record<string, Fact>;

export type FactKey = keyof typeof FACTS;
export const fact = (k: FactKey) => FACTS[k].value;
