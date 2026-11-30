import type { Guide } from "../types";

export const guide: Guide = {
  slug: "roobet-kyc",
  title: "Roobet KYC: Withdrawal Verification Explained",
  h1: "Roobet KYC and withdrawal verification explained",
  description:
    "Roobet's KYC/AML policy applies due diligence from registration onwards: identity, PEP and sanctions screening, and source of funds depending on activity.",
  updated: "2026-11-30",
  category: "Casino know-how",
  relatedGuides: ["stake-kyc", "bc-game-kyc", "what-is-kyc-at-casinos"],
  relatedReviews: [],
  body: [
    { type: "p", text: "Roobet's KYC and AML policy says due diligence applies at registration and throughout your relationship with it, at different moments depending on your activity (§4). Checks cover identity, politically-exposed-person and sanctions screening, and where your funds come from." },
    { type: "h2", text: "What Roobet's policy says" },
    { type: "table", head: ["Check", "What it covers"], rows: [["Identity", "Name, date of birth, address (§4)"], ["Screening", "PEP and sanctions lists (§4)"], ["Source of funds", "Where the money comes from, where appropriate (§4)"], ["Timing", "At registration and during the relationship, depending on activity (§4)"]], note: "From Roobet's KYC/AML policy, checked 20 November 2026." },
    { type: "h2", text: "What this means at withdrawal" },
    { type: "p", text: "The policy doesn't set a fixed amount. Verification can come at registration or later, and a withdrawal is a common moment for it. If you plan to deposit more than small amounts, expect identity and possibly source-of-funds checks." },
    { type: "h2", text: "Licence and operator" },
    { type: "p", text: "Roobet is operated by Raw Entertainment B.V. under a Curaçao licence, OGL/2024/687/0427." },
    { type: "h2", text: "If you want fewer checks" },
    { type: "p", text: "Our KYC data table shows which casinos state a trigger amount and which only ask in narrow cases, each sourced to the casino's own terms." },
    { type: "caveat", text: "Heads-up: no licensed casino promises never to ask for ID. Only play where online gambling is legal for you." },
  ],
  faq: [
    { q: "Does Roobet require KYC?", a: "Its policy applies due diligence from registration and throughout, depending on activity." },
    { q: "Does Roobet check source of funds?", a: "Its policy includes source-of-funds checks where appropriate (§4)." },
    { q: "Who operates Roobet?", a: "Raw Entertainment B.V., under Curaçao licence OGL/2024/687/0427." },
  ],
  sources: [
    { name: "Roobet: KYC/AML policy (§4)", url: "https://roobet.com/kyc-aml-policy" },
  ],
};
