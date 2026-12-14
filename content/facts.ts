// Every figure that appears on the site, with where it comes from. The tests fail if the built
// pages contain a number that is not registered here (dates excepted). Keep sources checkable.

export interface Fact { value: string; label: string; source: string }

export const FACTS = {
  yearsInProduct: { value: "9+", label: "years in product", source: "CV 2026-12-11: Product leader with 9+ years of experience" },
  yearsAtBank: { value: "7", label: "years at Société Générale", source: "Owner: 7 years at Société Générale" },
  tokensMultiple: { value: "6×", label: "more digital tokens held on the platform since I became Head of Product", source: "CV 2026-12-11: tokens held have grown 6x since May 2024" },
  pmsCoached: { value: "8", label: "PMs hired and coached as Head of Product", source: "CV 2026-12-11: hired, onboarded and coached 8 PMs in total" },
  teamSize: { value: "4", label: "PMs at most in the product team I built and led", source: "CV 2026-12-11: led a product team of up to 4 PMs at a time" },
  accounts: { value: "2M+", label: "account base on the wallet migration", source: "CV 2026-12-11: across a 2M+ account base (owner asked for it on the site, 2026-12-14)" },
} as const satisfies Record<string, Fact>;

export type FactKey = keyof typeof FACTS;
export const fact = (k: FactKey) => FACTS[k].value;
