import type { Guide } from "../types";

export const guide: Guide = {
  slug: "mirax-kyc",
  title: "Mirax Casino KYC: The €2,000 Rule and ID Checks",
  h1: "Mirax Casino KYC: when does Mirax ask for ID?",
  description:
    "Mirax's terms make KYC mandatory once your payments reach €2,000 in total, and allow ID checks at registration and before withdrawals. What it asks for.",
  updated: "2026-12-02",
  category: "Casino know-how",
  casino: "mirax",
  relatedGuides: ["mirax-withdrawal-time", "crypto-casinos-kyc-limit", "what-is-kyc-at-casinos"],
  relatedReviews: ["mirax"],
  body: [
    { type: "p", text: "Mirax Casino's current terms make KYC mandatory once your cumulative payments reach €2,000 (§10). They also say KYC may apply at registration, before deposits or withdrawals, or when legal or risk-based thresholds are reached (§9), and that ID and proof of address must be provided to register (§8)." },
    { type: "h2", text: "What Mirax's terms say" },
    { type: "table", head: ["Situation", "Rule"], rows: [["Registration", "ID and proof of address must be provided to register (§8); KYC may apply at registration (§9)"], ["Mandatory KYC", "Once cumulative payments reach €2,000 (§10)"], ["Other triggers", "Before deposits or withdrawals, or at legal or risk-based thresholds (§9)"], ["Methods", "Source of funds or wealth, video, biometric or liveness checks (§9)"], ["Phone call", "Mirax may call you; withdrawals can be paused until verified (§14)"], ["Review time", "Up to 30 working days (§8)"]], note: "From Mirax Casino's terms (effective 15 June 2026), checked 2 December 2026. Most clauses are unnumbered, so sections are cited by top-level number." },
    { type: "h2", text: "What you'll be asked for" },
    { type: "list", items: ["Photo ID", "Proof of address no older than 90 days", "Proof of payment", "Possibly source of funds, and a video, biometric or liveness check"] },
    { type: "h2", text: "What changed" },
    { type: "p", text: "Our earlier review described Mirax as having no ID step at registration. Its terms effective 15 June 2026 are stricter: they set a €2,000 threshold, allow checks at registration, and no longer name a licence or operator. Its weekly and monthly caps are fixed amounts the terms convert into your currency, so in bitcoin they move with the price. We updated our review, score and data table on 2 December 2026." },
    { type: "h2", text: "Withdrawal limits" },
    { type: "list", items: ["Minimum withdrawal €20", "Weekly and monthly caps: €10,000 and €40,000, shown converted into your currency (0.14 BTC and 0.56 BTC on 2 December 2026)", "Balances over €40,000 may be paid in monthly instalments of up to €40,000 (§10)"] },
    { type: "caveat", text: "Heads-up: Mirax's terms prohibit using a VPN to get around a game provider's block, and winnings can be confiscated (§4). Only play where online gambling is legal for you." },
  ],
  faq: [
    { q: "Does Mirax Casino require KYC?", a: "Yes, once your cumulative payments reach €2,000. Its terms also allow ID checks at registration and before deposits or withdrawals." },
    { q: "What documents does Mirax ask for?", a: "Photo ID, proof of address no older than 90 days and proof of payment, and possibly source of funds and a video, biometric or liveness check." },
    { q: "What is Mirax's withdrawal limit?", a: "€10,000 a week and €40,000 a month, shown converted into your currency (0.14 and 0.56 BTC on 2 December 2026), with a €20 minimum." },
    { q: "Can I play Mirax from the US?", a: "No. The US is on its restricted-country list." },
  ],
  sources: [
    { name: "Mirax Casino: terms and conditions (effective 15.06.2026, §4, §8–10, §14)", url: "https://www.miraxcasino.com/terms-and-conditions" },
  ],
};
