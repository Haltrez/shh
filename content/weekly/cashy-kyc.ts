import type { Guide } from "../types";

export const guide: Guide = {
  slug: "cashy-kyc",
  title: "Cashy KYC: Does Cashy Ask for ID to Withdraw?",
  h1: "Cashy KYC: does Cashy ask for ID?",
  description:
    "Cashy needs only an email or a Web3 wallet to sign up, but its terms let it ask for ID before any withdrawal, with no amount stated. What that means.",
  updated: "2026-11-30",
  category: "Casino know-how",
  casino: "cashy",
  relatedGuides: ["cashy-withdrawal-time", "bitstarz-kyc", "what-is-kyc-at-casinos"],
  relatedReviews: ["cashy"],
  body: [
    { type: "p", text: "Cashy doesn't ask for ID to sign up: an email or a Web3 wallet is enough. But its terms let it verify you on deposits and before any withdrawal, and if it asks for documents, it won't pay out until you provide them (§7.4). No threshold amount is given, so treat Cashy as KYC on request." },
    { type: "h2", text: "What Cashy's terms say" },
    { type: "table", head: ["Situation", "Rule"], rows: [["Sign-up", "Email or Web3 wallet, no ID. Cashy reserves the right to verify identity (§3.3)."], ["Withdrawals", "Can be checked on any withdrawal (§8.7.4). Without requested documents, payments are blocked (§7.4)."], ["Deposits", "Can trigger a check (§8.6.3)"], ["USD e-wallets", "Withdrawals to them can trigger a check (§8.7.9)"], ["Large wins", "Verified with the game provider (§8.7.8)"]], note: "From Cashy's terms and conditions, checked 17 November 2026." },
    { type: "h2", text: "Why 'no amount stated' matters" },
    { type: "p", text: "Some casinos say exactly when verification starts, like 7Bit at 0.03 BTC. Cashy doesn't: it can ask at its discretion. In practice, small everyday withdrawals often go through, but you can't rely on that. Decide before you deposit whether you'd be willing to send ID if asked." },
    { type: "h2", text: "Same operator as BitStarz" },
    { type: "p", text: "Cashy is run by Gareton B.V., which also runs BitStarz, under the same Curaçao licence (OGL/2024/165/0185). Their KYC clauses are almost identical, so what applies to one applies to the other." },
    { type: "h2", text: "What you'd be asked for" },
    { type: "list", items: ["Photo ID", "Proof of address", "Proof of payment"] },
    { type: "caveat", text: "Heads-up: Cashy's terms prohibit using a VPN to get around a provider's block, and winnings can be confiscated (§4.3). Only play where online gambling is legal for you." },
  ],
  faq: [
    { q: "Does Cashy require KYC?", a: "Not to sign up. Its terms let it ask for ID on deposits or before any withdrawal, with no amount stated." },
    { q: "Can I sign up to Cashy with a wallet?", a: "Yes. Cashy accepts sign-up with an email or a Web3 wallet." },
    { q: "Is Cashy the same company as BitStarz?", a: "Yes. Both are run by Gareton B.V. under the same Curaçao licence." },
    { q: "Can I play Cashy from the US?", a: "No. The US is on its restricted-country list." },
  ],
  sources: [
    { name: "Cashy: terms and conditions (§3, §7, §8)", url: "https://cashy.com/terms-and-conditions" },
  ],
};
