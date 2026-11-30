import type { Guide } from "../types";

export const guide: Guide = {
  slug: "7bit-kyc",
  title: "7Bit Casino KYC: When It Asks for ID (0.03 BTC)",
  h1: "7Bit Casino KYC: when does it ask for ID?",
  description:
    "7Bit lets you start without ID, but KYC becomes mandatory once your total payments reach 0.03 BTC. What it asks for, how long checks take and the caps.",
  updated: "2026-11-30",
  category: "Casino know-how",
  casino: "7bit",
  relatedGuides: ["7bit-withdrawal-time", "crypto-casinos-kyc-limit", "what-is-kyc-at-casinos"],
  relatedReviews: ["7bit"],
  body: [
    { type: "p", text: "7Bit Casino doesn't ask for ID when you sign up or start playing. Its terms make KYC mandatory once your cumulative payments reach 30 mBTC (0.03 BTC) (§9.2). It's one of the few crypto casinos that writes an actual number into its terms, so you know in advance when verification will happen." },
    { type: "h2", text: "The rule, from 7Bit's terms" },
    { type: "table", head: ["Situation", "What 7Bit's terms say"], rows: [["Sign-up", "No ID needed to start. A check at registration is allowed (§8.8) but isn't routine."], ["Mandatory KYC", "Once cumulative payments reach 30 mBTC, 0.03 BTC (§9.2)"], ["Other triggers", "Legal or risk-based thresholds, a change of payment method or withdrawal address (§8.8)"], ["Source of funds", "Can be requested where required (§8.7)"], ["Video call", "7Bit may ask for one (§8.12)"]], note: "From 7Bit Casino's terms and conditions, checked 17 November 2026." },
    { type: "h2", text: "What you'll be asked for" },
    { type: "list", items: ["Photo ID", "Proof of address no older than 90 days", "Proof of payment, for the method you deposited with"] },
    { type: "p", text: "7Bit says reviews can take up to 30 working days. Until verification is complete, a withdrawal can stay pending." },
    { type: "h2", text: "What 0.03 BTC means in practice" },
    { type: "p", text: "The threshold is cumulative: it counts your total payments over time, not one transaction. Whether 0.03 BTC is a lot depends on the bitcoin price on the day, so convert it before you plan a bankroll. If you expect to move more than that in total, assume you'll be verified and decide before you deposit whether you're fine with that." },
    { type: "h2", text: "Limits that matter as much as KYC" },
    { type: "list", items: ["Minimum withdrawal 0.3 mBTC", "0.15 BTC per week and 0.6 BTC per month", "Bigger wins are paid in monthly instalments (§9.9–9.11)"] },
    { type: "caveat", text: "Heads-up: 7Bit's terms prohibit using a VPN to get around a provider's block, and say winnings can be confiscated (§4.2). Only play where online gambling is legal for you." },
  ],
  faq: [
    { q: "Does 7Bit Casino require KYC?", a: "Not to start. KYC becomes mandatory once your total payments reach 0.03 BTC, and 7Bit can also check you for risk-based reasons." },
    { q: "What documents does 7Bit ask for?", a: "Photo ID, proof of address no older than 90 days, and proof of payment. It may also ask for a video call." },
    { q: "How long does 7Bit verification take?", a: "Its terms say reviews can take up to 30 working days." },
    { q: "Can I play 7Bit from the US?", a: "No. The US is on 7Bit's restricted-country list." },
  ],
  sources: [
    { name: "7Bit Casino: terms and conditions (§8–9)", url: "https://7bitcasino.com/terms-and-conditions" },
  ],
};
