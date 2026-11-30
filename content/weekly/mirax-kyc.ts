import type { Guide } from "../types";

export const guide: Guide = {
  slug: "mirax-kyc",
  title: "Mirax Casino KYC: Verification Before Withdrawal",
  h1: "Mirax Casino KYC: does Mirax ask for ID?",
  description:
    "Mirax asks for no ID at sign-up, but can verify you before any withdrawal, even by video call. What it asks for and what its 'anonymity' claim means.",
  updated: "2026-11-30",
  category: "Casino know-how",
  casino: "mirax",
  relatedGuides: ["mirax-withdrawal-time", "is-crypto-gambling-anonymous", "what-is-kyc-at-casinos"],
  relatedReviews: ["mirax"],
  body: [
    { type: "p", text: "Mirax Casino has no ID step at registration. But its terms reserve the right to verify your identity before processing any withdrawal, and withdrawal requests stay pending until that's done (§8.4, §11.2). Mirax markets \"total anonymity\"; its own terms don't promise that." },
    { type: "h2", text: "What Mirax's terms say" },
    { type: "table", head: ["Situation", "Rule"], rows: [["Sign-up", "No verification step at registration"], ["Withdrawals", "Identity can be verified before any withdrawal; requests stay pending until it's done (§8.4, §11.2)"], ["Documents", "Photo ID, proof of address and proof of payment, on request (§9.4)"], ["Calls", "Phone or video verification is possible (§8.4, §9.4)"]], note: "From Mirax Casino's terms and conditions, checked 17 November 2026." },
    { type: "h2", text: "Marketing vs terms" },
    { type: "p", text: "\"Total anonymity\" is a sales line. The binding document is the terms, and they let Mirax ask for ID, proof of address and even a video call before paying you. That doesn't make Mirax unusual: almost every licensed crypto casino keeps that right. It just means you shouldn't deposit money you'd only withdraw if you never have to verify." },
    { type: "h2", text: "Withdrawal limits" },
    { type: "list", items: ["Minimum withdrawal €20", "€10,000 per rolling week", "€40,000 per month (§11.1, §11.8)"] },
    { type: "caveat", text: "Heads-up: Mirax's terms prohibit using a VPN to get around geographic restrictions, and winnings can be confiscated (§3.2). Only play where online gambling is legal for you." },
  ],
  faq: [
    { q: "Does Mirax Casino require KYC?", a: "Not to sign up. Its terms let it verify you before any withdrawal." },
    { q: "Is Mirax Casino anonymous?", a: "No. Its marketing says \"total anonymity\", but its terms allow ID, proof of address and video verification." },
    { q: "What is Mirax's withdrawal limit?", a: "€10,000 per rolling week and €40,000 per month, with a €20 minimum." },
    { q: "Can I play Mirax from the US?", a: "No. The US is on its restricted-country list." },
  ],
  sources: [
    { name: "Mirax Casino: terms and conditions (§3, §8, §9, §11)", url: "https://www.miraxcasino.com/terms-and-conditions" },
  ],
};
