// Every figure that appears on the site, with where it comes from. The tests fail if the built
// pages contain a number that is not registered here (dates excepted). Keep sources checkable.

export interface Fact { value: string; label: string; source: string }

export const FACTS = {
  yearsInProduct: { value: "9+", label: "years in product", source: "CV 2026-12-11: Product leader with 9+ years of experience" },
  tokensMultiple: { value: "6×", label: "more digital tokens held on the platform since I became Head of Product", source: "CV 2026-12-11: tokens held have grown 6x since May 2024" },
  teamSize: { value: "4", label: "PMs at most in the product team I built and led", source: "CV 2026-12-11: led a product team of up to 4 PMs at a time" },
  accounts: { value: "2M+", label: "account base on the wallet migration", source: "CV 2026-12-11: across a 2M+ account base (owner asked for it on the site, 2026-12-14)" },
  platformUsers: { value: "1,500+", label: "employees using the low-code platform", source: "CV 2026-12-14: low-code/no-code platform used by 1,500+ employees" },
  buildersGrowth: { value: "35%", label: "increase in employees building their own apps", source: "CV 2026-12-14: +35% growth in employees building their own apps" },
} as const satisfies Record<string, Fact>;

export type FactKey = keyof typeof FACTS;
export const fact = (k: FactKey) => FACTS[k].value;
