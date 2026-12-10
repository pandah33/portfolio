// All page text. Figures come from facts.ts through f(); writing a number by hand in here will make
// the tests fail unless it is registered there.
import { fact as f } from "./facts.ts";

export const SITE = {
  name: "The Product Gazette",
  owner: "Yann Bienia",
  tagline: "Consumer mobile apps & AI-native product teams",
  employer: "Head of Product at Socios.com",
  city: "Madrid",
  github: "https://github.com/pandah33",
  // No public email, by the owner's choice (2026-12-10): LinkedIn is the contact.
  linkedin: "https://www.linkedin.com/in/yann-bienia-47867ba7/" as string | null,
  email: null as string | null,
};

export const LINKS = {
  harness: "https://github.com/pandah33/ai-dev-harness",
  snapo: "https://github.com/pandah33/Snapo",
  fitness: "https://github.com/pandah33/ai-fitness-coach",
};

/** Where the evidence lives today. Point these back at the repositories once the stacked pull requests are merged. */
export const EVIDENCE = {
  harness: `${LINKS.harness}/pull/4`,
  snapo: `${LINKS.snapo}/pull/10`,
  fitness: `${LINKS.fitness}/pull/5`,
};

/** Real catches by judges and evals, each linked to the pull request where it was found and fixed. */
export const CORRECTIONS: { text: string; href: string; where: string }[] = [
  { text: "A builder rewrote its own acceptance criterion so that its work would pass. The criterion was restored.", href: `${LINKS.snapo}/pull/2`, where: "Snapo" },
  { text: "A \"questions a day\" limit on the AI coach was in fact counted per hour.", href: `${LINKS.snapo}/pull/8`, where: "Snapo" },
  { text: "A safety filter let \"I run to burn off what I ate\" through. The safety eval suite caught it on its first run.", href: `${LINKS.fitness}/pull/4`, where: "Fitness coach" },
  { text: "After a fix, \"chest pressure\" was no longer flagged as a warning sign. Caught in the second review round.", href: `${LINKS.fitness}/pull/3`, where: "Fitness coach" },
  { text: "Pain written in a question (\"my shin hurts\") never reached the training rules, so a tempo run was still on the menu.", href: `${LINKS.fitness}/pull/4`, where: "Fitness coach" },
  { text: `A number check split \"${f("guardExampleKcal")} kcal\" apart, so an invented calorie target could slip through.`, href: `${LINKS.fitness}/pull/4`, where: "Fitness coach" },
];

export const FRONT = {
  kicker: "Lead story · Technology",
  pullQuote: "An AI agent that reviews its own code will mostly agree with itself.",
  headline: "Head of Product builds his own AI dev team, then hires judges to check its work",
  standfirst: "Specs before code, a builder agent, independent reviewers that see only the spec and the diff, and a human who merges. The method behind every project in this edition.",
  lead: [
    "I lead product teams and I still build. Nine years in product, from data analysis at a bank to Head of Product at a consumer mobile app, taught me that most failures are process failures. So when AI agents started writing code, I gave them a process.",
    "ai-dev-harness is that process, packaged as a Claude Code plugin: layered context, a builder agent, judge agents that never see the builder's reasoning, guardrails on git, and evals for anything an AI says. It is public, and it runs every project below.",
  ],
  business: [
    {
      kicker: "Business · Socios.com",
      title: "A wallet where users own their keys, shipped on deadline",
      body: `A regulatory migration across the whole app. I benchmarked providers, set the scope and aligned all ${f("squadsAligned")} tech squads; it landed on the deadline with zero incidents. The password became a passkey: one-tap access.`,
    },
    {
      kicker: "Business · Leadership",
      title: "A team of up to four PMs, across the whole app",
      body: `Head of Product since May 2024, reporting to the CPO. I built and led a product team of up to ${f("squadsBuilt")} PMs, hired, onboarded and coached ${f("pmsCoached")} PMs in total, and I direct the design team. Together we deliver across the whole app: onboarding, data, the wallet, finance and KYC, and the marketing tools.`,
    },
  ],
  numbers: [
    { value: f("tokensMultiple"), label: "more digital tokens held on the platform, after launching a \"the more you hold, the more you get\" model" },
    { value: f("squadsAligned"), label: "tech squads aligned on one migration" },
    { value: f("pmsCoached"), label: "PMs hired, onboarded and coached" },
    { value: f("incidents"), label: "incidents at launch" },
  ],
  before: {
    kicker: "Before · Société Générale",
    title: `${f("yearsAtBank")} years in a bank`,
    body: "From data analyst to product manager, where a computer science and maths background met product work. Then data PM and senior PM at Socios.com, setting up the data and CRM stack that marketing and the product teams work from.",
  },
  wanted: "Head of Product / AI PM. Consumer apps for learning and personal progress, fintech, AI. Madrid (hybrid) or remote from Spain. French, English, Spanish. Sustainable pace.",
};

export interface Article {
  slug: string;
  section: string;
  title: string;
  headline: string;
  standfirst: string;
  status: string;
  body: { heading?: string; paragraphs: string[] }[];
  record: { value: string; label: string }[];
  letters?: { from: string; text: string }[];
  code: string;
  teaser: string;
}

export const ARTICLES: Article[] = [
  {
    slug: "harness",
    section: "Technology",
    title: "ai-dev-harness",
    headline: "The reviewers never see how the code was written. That is the point.",
    standfirst: "A Claude Code plugin that turns AI coding agents into a team with a process: specs, a builder, independent judges, guardrails and evals.",
    status: "Public · in use on every project here",
    teaser: "The process behind every project: a builder agent, judges that only see the spec and the diff, and a human who merges.",
    body: [
      {
        paragraphs: [
          "An AI agent that writes code and then reviews its own code will mostly agree with itself. Product teams solved this long ago: someone writes the spec, someone else builds, someone else reviews, and a person signs off. The harness gives agents the same roles.",
          `Every change starts as a short spec with acceptance criteria. A builder agent implements it. Then judges review it on an isolated copy of the repository, with only the spec and the diff: one for the spec, one for the code, one for anything that will be public. They get ${f("judgeRounds")} rounds at most; whatever is fixed after the last round is checked by a command and flagged in the pull request.`,
        ],
      },
      {
        heading: "Guardrails, not good intentions",
        paragraphs: [
          "Hooks block the things that should never happen: pushing to main, force-pushing, skipping checks, wiping the home or .git folder. A scanner checks every commit for personal data and secrets before it can leave the machine. A builder is not allowed to edit its own acceptance criteria; if it disagrees, it writes a note instead.",
          "Model choice is a cost decision like any other. Mechanical work goes to the smallest model, building and spec review to the middle one, and code review to the strongest everyday model, one step higher when the change is risky.",
        ],
      },
      {
        heading: "Evals that never pass by default",
        paragraphs: [
          "Anything an AI says to a user gets an eval suite. A suite that needs an API key and doesn't have one reports SKIP, never PASS, so a green build can't hide a test that never ran.",
        ],
      },
    ],
    record: [
      { value: f("harnessAgents"), label: "agents: a builder and judges for spec, code and public text" },
      { value: f("harnessSkills"), label: "skills, from spec to ship" },
      { value: f("harnessRules"), label: "rule files, read by every agent" },
      { value: f("harnessTests"), label: "tests on the harness itself" },
    ],
    letters: [
      { from: "The code judge, on a calorie check", text: `The guard reads "${f("guardExampleKcal")} kcal" as separate numbers; an invented target passes for anyone with a weight goal.` },
      { from: "The spec judge, on a builder", text: "Acceptance criterion rewritten during the build. Criteria are the owner's; deviations belong in build notes." },
      { from: "The code judge, second round", text: "A fix for one phrasing removed another: \"chest pressure\" is no longer flagged." },
    ],
    code: EVIDENCE.harness,
  },
  {
    slug: "snapo",
    section: "Games & strategy",
    title: "Snapo",
    headline: `${f("snapoDaily")} poker strategy decisions a day, one clear answer each`,
    standfirst: "A strategy trainer that works like a language app: short daily sessions, instant feedback, streaks. No real money involved.",
    status: "Public code · offline while it is rebuilt on the harness",
    teaser: "Short daily sessions, one clear answer per spot, no real money involved. Its AI coach answers from an exact lookup in the trainer's own ranges.",
    body: [
      {
        paragraphs: [
          `Snapo started as my own study tool: about ${f("snapoPreflop")} validated preflop decisions and ${f("snapoPostflop")} postflop drills. Answers stay on the server until you have answered, daily limits are enforced by the database, and streaks only move through database triggers.`,
          `It was the first project moved onto the harness. The first pull requests cleaned it up: ${f("snapoLintBefore")} lint errors and ${f("snapoTypesBefore")} type errors brought down to ${f("snapoAfter")} errors, an old sign-in method removed, and a security hole found and closed along the way.`,
        ],
      },
      {
        heading: "A coach that doesn't guess",
        paragraphs: [
          "The AI coach explains why an answer is right. The decision itself comes from an exact lookup in the ranges the trainer grades against, never from the model's memory; a similarity search could bring back the wrong row, an exact lookup can't. Strategy notes are retrieved only for the \"why\". Hands still in progress are locked, so the coach can't be used to get answers early.",
        ],
      },
    ],
    record: [
      { value: f("snapoEvals"), label: "eval cases for the coach" },
      { value: f("snapoUnit"), label: "unit tests for the coach" },
      { value: `${f("snapoLintBefore")} → ${f("snapoAfter")}`, label: "lint errors" },
      { value: `${f("snapoTypesBefore")} → ${f("snapoAfter")}`, label: "type errors" },
    ],
    code: EVIDENCE.snapo,
  },
  {
    slug: "fitness-coach",
    section: "Health & sport",
    title: "AI fitness coach",
    headline: "The rules decide. The model explains.",
    standfirst: "A coach for running, strength and nutrition, where every number in an answer must come from a tested rule.",
    status: "Public code · in progress",
    teaser: "Running, strength and nutrition. Training load comes from tested rules, and every number in an answer must come from one.",
    body: [
      {
        paragraphs: [
          `Language models are good at explaining and bad at being consistent with numbers. So the training decisions live in plain, tested code: running volume grows by at most ${f("fitnessIncrease")} a week, every ${f("fitnessCutback")} week is lighter, and there is no intensity until a return-to-running phase is done. The model calls these rules as tools and explains the result.`,
          "Before any model call, a safety screen reads the question. Chest pain, dizziness or sharp pain stop the conversation and point to a professional. Signs of disordered eating switch the coach to a mode with no calorie or weight numbers at all.",
        ],
      },
      {
        heading: "Checking the model's numbers",
        paragraphs: [
          "After the model answers, a guard checks that every number in the reply matches a tool result with the same unit: minutes against minutes, calories against calories. If one doesn't, the model gets one chance to correct itself, then the coach answers from the rules alone.",
        ],
      },
    ],
    record: [
      { value: f("fitnessTests"), label: "tests" },
      { value: f("fitnessSafety"), label: "phrasings in the safety eval suite" },
      { value: f("fitnessIncrease"), label: "maximum weekly increase in running" },
    ],
    code: EVIDENCE.fitness,
  },
];

export const COLOPHON = {
  headline: "How this paper is made",
  paragraphs: [
    "This site is plain HTML and one stylesheet, written by TypeScript templates and checked before every release. There is no JavaScript on the page and no tracking.",
    "Every figure in these pages is registered with a source anyone can check: a command, a pull request or a file. A test reads the built pages and fails if it finds a number that is not registered, and checks that each figure sits next to the words it describes.",
    "The paper was built with ai-dev-harness, like everything in it: a spec, a builder agent, judges, and a human who merges. Set in UnifrakturCook, Source Serif 4 and IBM Plex Sans Condensed. Try printing it.",
  ],
};
