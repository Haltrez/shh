import type { Guide } from "../types";

export const guide: Guide = {
  slug: "duel-kyc",
  title: "Duel KYC: Does Duel Ask for ID?",
  h1: "Duel KYC: does Duel ask for ID?",
  description:
    "Duel needs no ID or even an email to sign up, but its terms reserve the right to request KYC before a withdrawal. What that means and who does the checks.",
  updated: "2026-11-30",
  category: "Casino know-how",
  casino: "duel",
  relatedGuides: ["duel-withdrawal-time", "crypto-casinos-without-email", "what-is-kyc-at-casinos"],
  relatedReviews: ["duel"],
  body: [
    { type: "p", text: "Duel asks for no ID at sign-up: a username and password are enough, and email is optional. Its terms reserve the right to request KYC before processing a withdrawal, with no amount stated, and say Duel isn't liable if you lose access to funds because you didn't provide documents." },
    { type: "h2", text: "What Duel's terms say" },
    { type: "table", head: ["Situation", "Rule"], rows: [["Sign-up", "Username and password; email optional; Google or Steam login also available"], ["Withdrawals", "\"We reserve the right to request KYC (identity verification) before processing a withdrawal.\" (Deposits & Withdrawals)"], ["Betting rules", "Attempts to get around its betting rules may lead to KYC (Betting)"], ["AML", "Funds can be frozen and shared with authorities (AML Compliance)"], ["Verification partner", "Duel names Checkin.com for identity and document checks (Data & Privacy)"]], note: "From Duel's Terms of Service (updated 3 November 2026), checked 25 November 2026." },
    { type: "h2", text: "No published threshold" },
    { type: "p", text: "Duel publishes no amount that triggers verification and no separate KYC policy page. The decision is at its discretion. Our own test withdrawal arrived in under 3 minutes, but that's one test, not a promise about when Duel will ask." },
    { type: "h2", text: "No welcome bonus, so no wagering checks" },
    { type: "p", text: "Duel doesn't run a deposit bonus. It gives 50% instant rakeback on slots instead, withdrawable straight away. That removes one common reason casinos hold withdrawals: unfinished bonus wagering." },
    { type: "caveat", text: "Heads-up: Duel doesn't accept players from the US, UK, Spain, Germany, France, the Netherlands, Australia, Venezuela and other listed countries. Only play where online gambling is legal for you." },
  ],
  faq: [
    { q: "Does Duel require KYC?", a: "Not to sign up. Its terms let it request KYC before processing a withdrawal, with no amount stated." },
    { q: "Do I need an email for Duel?", a: "No. Email is optional; a username and password are enough." },
    { q: "Who does Duel's identity checks?", a: "Its terms name Checkin.com as the identity and document verification partner." },
    { q: "Can I play Duel from the US?", a: "No. The US is on Duel's restricted-country list." },
  ],
  sources: [
    { name: "Duel: Terms of Service (updated 03.11.2026)", url: "https://duel.com/policies/tos" },
  ],
};
