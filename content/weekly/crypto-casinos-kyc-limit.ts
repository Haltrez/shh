import type { Guide } from "../types";

export const guide: Guide = {
  slug: "crypto-casinos-kyc-limit",
  title: "Crypto Casinos That State a KYC Limit",
  h1: "Which crypto casinos tell you when KYC kicks in?",
  description:
    "Most crypto casinos can ask for ID whenever they choose. Only a few state an amount. Which ones do, what the limits are, and how to plan around them.",
  updated: "2026-12-02",
  category: "Casino know-how",
  relatedGuides: ["7bit-kyc", "what-is-kyc-at-casinos", "is-crypto-gambling-anonymous"],
  relatedReviews: [],
  body: [
    { type: "p", text: "Of the casinos we rank, three state an amount that triggers verification: 7Bit Casino (KYC mandatory once your total payments reach about 0.03 BTC), Mirax Casino (mandatory at €2,000 in cumulative payments) and KoalaBet (no KYC until you pass $5,000 in deposits or withdrawals, confirmed by KoalaBet). The others, Cashy, BitStarz, Duel and MetaWin, can ask for ID at their discretion, with no amount stated." },
    { type: "h2", text: "Stated limits vs 'on request'" },
    { type: "table", head: ["Casino", "KYC trigger", "Type"], rows: [["KoalaBet", "$5,000 in deposits or withdrawals (confirmed by KoalaBet)", "Stated amount"], ["7Bit Casino", "About 0.03 BTC in total payments (§9.2)", "Stated amount"], ["MetaWin", "At its discretion (§10.0.4)", "On request"], ["Duel", "Before processing a withdrawal, at its discretion", "On request"], ["Cashy", "Any withdrawal or deposit; no amount (§8.7.4)", "On request"], ["BitStarz", "Any withdrawal or deposit; no amount (§8.7.4)", "On request"], ["Mirax Casino", "€2,000 in cumulative payments (§10); also possible at registration (§9)", "Stated amount"]], note: "From each casino's terms or, for KoalaBet, confirmed by the casino. Full table with sources: our KYC data page." },
    { type: "h2", text: "Why a stated amount helps" },
    { type: "p", text: "A stated amount lets you plan. If you know verification starts at 0.03 BTC in total payments, you can decide in advance whether you'll stay under it or verify. With 'on request', any withdrawal can be paused for documents, so you should decide before depositing whether you'd send ID if asked." },
    { type: "h2", text: "Even stated limits have exceptions" },
    { type: "p", text: "A stated amount isn't a promise of no checks below it. 7Bit's terms also allow checks for risk-based reasons or a change of withdrawal address (§8.8), and every licensed casino keeps anti-money-laundering rights. Any casino can request ID in specific cases." },
    { type: "h2", text: "Plan your bankroll around it" },
    { type: "list", items: ["Convert crypto thresholds into your currency on the day you play; 0.03 BTC changes with the price.", "Count deposits and withdrawals together where the rule says so.", "If you'll go over the limit, verify before a big withdrawal rather than during it."] },
    { type: "caveat", text: "Heads-up: no licensed casino is anonymous. A stated limit tells you when ID becomes mandatory, not that it will never be asked for below it." },
  ],
  faq: [
    { q: "Which crypto casinos have a KYC limit?", a: "Among those we rank: 7Bit Casino (about 0.03 BTC in total payments), Mirax Casino (€2,000 in cumulative payments) and KoalaBet ($5,000 in deposits or withdrawals)." },
    { q: "Can a casino ask for ID below its limit?", a: "Yes. Risk-based and anti-money-laundering checks can happen at any time." },
    { q: "What does 'KYC on request' mean?", a: "The casino can ask for ID at its discretion, with no amount stated in its terms." },
  ],
  sources: [
    { name: "7Bit Casino: terms (§8.8, §9.2)", url: "https://7bitcasino.com/terms-and-conditions" },
    { name: "MetaWin: terms (§10.0.4)", url: "https://metawin.com/terms-and-conditions" },
    { name: "Cashy: terms (§8.7.4)", url: "https://cashy.com/terms-and-conditions" },
    { name: "Mirax Casino: terms (§9–10)", url: "https://www.miraxcasino.com/terms-and-conditions" },
    { name: "Duel: Terms of Service", url: "https://duel.com/policies/tos" },
  ],
};
