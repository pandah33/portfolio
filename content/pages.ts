// All page text. Figures come from facts.ts through f(); writing a number by hand in here will make
// the tests fail unless it is registered there. Wording follows the CV of 11 December 2026.
import { fact as f } from "./facts.ts";

export const SITE = {
  owner: "Yann Bienia",
  title: "Yann Bienia · Product leader",
  description: "Product leader with 9+ years of experience in consumer fintech and mobile apps, based in Madrid.",
  github: "https://github.com/pandah33",
  // No public email, by the owner's choice (2026-12-10): LinkedIn is the contact.
  linkedin: "https://www.linkedin.com/in/yann-bienia-47867ba7/",
};

export const HERO = {
  eyebrow: "Product leader · Consumer fintech & mobile apps · Madrid",
  headline: "I lead consumer apps, and I still build.",
  intro: `Product leader with ${f("yearsInProduct")} years of experience, leading a consumer fintech mobile app where tokens held have grown ${f("tokensMultiple")} since I became Head of Product. I built and coached a PM team, led our regulatory wallet switch across a ${f("accounts")} account base with no incidents, and moved the product team onto the AI-assisted delivery I helped build. I started in capital markets at Société Générale, as a data analyst, then as product manager of data products used by traders.`,
  open: "Open to Head of Product, Lead and Senior PM roles · Madrid hybrid or remote in Europe · French, English, Spanish",
  phone: { label: "Digital tokens held", value: f("tokensMultiple"), since: "since I became Head of Product" },
  badges: [`Wallet migration · ${f("accounts")} accounts`, "AI delivery, co-built with tech"],
};

export const FIGURES = [
  { value: f("yearsInProduct"), label: "years in product, from data analysis to leading a product team" },
  { value: f("tokensMultiple"), label: "more digital tokens held on the platform since I became Head of Product" },
  { value: f("teamSize"), label: "PMs in the product team I built and led as Head of Product" },
];

export interface Role { title: string; company: string; dates: string; intro?: string; bullets: string[] }

/** Bullets may hold <strong> for the figure or the heart of the sentence; nothing else. */
export const ROLES: Role[] = [
  {
    title: "Head of Product",
    company: "Socios.com",
    dates: "May 2024 – today",
    intro: `Regulated consumer fintech app (iOS, Android and web) where fans buy and hold digital tokens from their clubs and earn rewards. I built and led a product team of up to ${f("teamSize")} PMs. I also direct the design team and report to the CPO.`,
    bullets: [
      `Tokens held on the platform have grown <strong>${f("tokensMultiple")}</strong> since I became Head of Product: when the company moved to value per user, I led the product rebuild around it, backed by our data and user research.`,
      `<strong>${f("accounts")} account base</strong> switched to a new wallet model where users control their own funds: I owned this year-long, regulation-driven project, coordinating every team across the company. Delivered on time with <strong>no incidents</strong>.`,
      "Shipped across the whole app: onboarding, data, wallets, the rewards marketplace with auctions, finance &amp; KYC, and the marketing tools.",
      "Leading the app redesign around user activation, as part of its AI-first rewrite (not live yet).",
      "Ran user discovery with the UX research team, defining the core test scenarios and joining user sessions.",
      `Co-built our "AI factory" with the tech team: one PRD is the spec, AI agents build from it and judge agents check their work. Then moved the product org onto it from Scrum: same delivery pace with <strong>far less coordination overhead</strong>.`,
    ],
  },
  {
    title: "Senior Product Manager",
    company: "Socios.com",
    dates: "October 2022 – May 2024",
    bullets: [
      "Set up the data &amp; CRM stack (Braze for lifecycle messaging, Adjust for mobile attribution, Google Analytics) and coached marketing and product teams to base their decisions on it.",
      "Owned the migration of the wallet, the core of the app, in the full rewrite to React Native (mobile) and React (web).",
    ],
  },
  {
    title: "Data analyst, then Product Manager",
    company: "Société Générale CIB (Global Markets)",
    dates: "October 2015 – September 2022",
    intro: "Started as a data analyst (market risk) and Python developer on the financing desk, then moved into product as Product Manager.",
    bullets: [
      `Led product for a low-code / no-code platform used by <strong>${f("platformUsers")} employees</strong>, migrating legacy VBA tools to a secure Python-based system, with a <strong>${f("buildersGrowth")} increase</strong> in employees building their own apps.`,
      "Built an application from scratch to monitor collateralized financing activity, owning it from discovery with traders and risk-modelling teams through delivery and support.",
    ],
  },
];

export const HOW = [
  { title: "Start from the data", text: "I started as a data analyst. Most of my product calls still start with the numbers and with what users tell us." },
  { title: "AI-native delivery", text: "I built a Claude workflow that turns my ideas and prototypes into PRDs, and I use agents and judges on my own projects." },
  { title: "Growing PMs", text: "Hiring, onboarding and coaching product managers, while staying hands-on with day-to-day product work." },
  { title: "New domains, quickly", text: "Internal bank tools, digital wallets, back-office tools for partner teams. I learn a new domain quickly and explain it in plain words." },
];

/** Hidden until the first project (Snapo) is online: an empty "coming soon" section reads as unfinished. */
export const PROJECTS = {
  show: false,
  title: "Side projects",
  text: "Things I build on my own time, with AI agents and evals. Coming next on this page.",
};

export const FOOTER = { headline: "Hiring a Head of Product or a Lead PM? Let's talk." };
