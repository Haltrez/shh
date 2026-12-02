import type { Guide } from "../types";

export const guide: Guide = {
  slug: "bc-game-kyc",
  title: "BC.Game KYC: What You Verify and When",
  h1: "BC.Game KYC: what you need to verify and when",
  description:
    "BC.Game's terms allow verification before account activation, before deposits or withdrawals, or whenever it decides, including selfie or biometric checks.",
  updated: "2026-12-02",
  category: "Casino know-how",
  relatedGuides: ["stake-kyc", "roobet-kyc", "what-is-kyc-at-casinos"],
  relatedReviews: [],
  body: [
    { type: "p", text: "BC.Game's terms say verification may be required before your account is activated, before deposits or withdrawals, when unusual activity is detected, or periodically (§6.3). Requirements can include selfie or biometric checks and proof that you own your crypto wallet (§6.2)." },
    { type: "h2", text: "What BC.Game's terms say" },
    { type: "table", head: ["Situation", "Rule"], rows: [["Account activation", "Verification may be required before it (§6.3)"], ["Deposits and withdrawals", "Verification may be required before either (§6.3)"], ["Unusual activity", "Can trigger verification (§6.3)"], ["Methods", "Selfie or biometric verification, proof of crypto wallet ownership (§6.2)"], ["VPNs", "Not automatically prohibited, but BC.Game may act where a VPN is used from a restricted jurisdiction or to get around regulatory rules (§13.7)"]], note: "From BC.Game's terms of service, checked 2 December 2026." },
    { type: "h2", text: "Licence and operator" },
    { type: "p", text: "BC.Game is operated by Twocent Technology Limited (Belize) under an Anjouan licence, ALSI-202410011-FI1." },
    { type: "h2", text: "Where BC.Game isn't available" },
    { type: "p", text: "Its terms list Australia, Austria, France, Germany, the Netherlands, Spain, the Comoros, the UK, mainland China, Hong Kong, Macau, the US, FATF-blacklisted countries and others (§4.3)." },
    { type: "h2", text: "How it compares" },
    { type: "p", text: "BC.Game's clause is among the broadest we track: it can ask before you've even played. Casinos with narrower rules are listed in our KYC data table." },
    { type: "caveat", text: "Heads-up: BC.Game's terms say it may take proportionate action under its terms if you use a VPN to reach it from a restricted country (§13.7). Only play where online gambling is legal for you." },
  ],
  faq: [
    { q: "Does BC.Game require KYC?", a: "It can. Its terms allow verification before activation, before deposits or withdrawals, or whenever it considers it necessary." },
    { q: "Does BC.Game ask for a selfie?", a: "Its terms allow selfie or biometric verification (§6.2)." },
    { q: "Is BC.Game available in the US?", a: "No. The US is on its restricted list (§4.3)." },
  ],
  sources: [
    { name: "BC.Game: terms of service (§4.3, §6.2, §6.3, §13.7)", url: "https://bc.game/help/terms-service" },
  ],
};
