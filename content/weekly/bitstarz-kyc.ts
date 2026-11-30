import type { Guide } from "../types";

export const guide: Guide = {
  slug: "bitstarz-kyc",
  title: "BitStarz KYC: When BitStarz Asks for ID",
  h1: "BitStarz KYC: when does BitStarz ask for ID?",
  description:
    "BitStarz needs no ID to sign up or deposit, but can ask before paying out, with no amount stated. Its KYC rules, the documents, and the link to Cashy.",
  updated: "2026-11-30",
  category: "Casino know-how",
  casino: "bitstarz",
  relatedGuides: ["bitstarz-withdrawal-time", "cashy-kyc", "what-is-kyc-at-casinos"],
  relatedReviews: ["bitstarz"],
  body: [
    { type: "p", text: "BitStarz doesn't ask for ID to sign up or deposit: an email is enough. Its terms let it verify you on deposits or before any withdrawal, and if it asks, it won't pay out until you've sent the documents (§7.4). There's no threshold amount, so BitStarz is KYC on request." },
    { type: "h2", text: "What BitStarz's terms say" },
    { type: "table", head: ["Situation", "Rule"], rows: [["Sign-up and deposits", "No ID needed. BitStarz reserves the right to verify (§3.3, §8.6.3)."], ["Withdrawals", "Can be checked on any withdrawal (§8.7.4); without requested documents, payments are blocked (§7.4)"], ["USD e-wallets", "Withdrawals to them can trigger a check (§8.7.9)"]], note: "From BitStarz's terms, checked 17 November 2026." },
    { type: "h2", text: "Documents if you're asked" },
    { type: "list", items: ["Photo ID", "Proof of address no older than 90 days", "Proof of payment"] },
    { type: "h2", text: "Big wins are paid in instalments" },
    { type: "p", text: "BitStarz sets no fixed withdrawal cap in its terms, but substantial wins may be paid in monthly instalments (§8.7.3). Combined with KYC on request, that means a large win is the most likely moment to be verified." },
    { type: "h2", text: "Same rules as Cashy" },
    { type: "p", text: "BitStarz and Cashy are both run by Gareton B.V. under the same Curaçao licence (OGL/2024/165/0185), and their KYC clauses match almost word for word." },
    { type: "caveat", text: "Heads-up: BitStarz's terms prohibit using a VPN to get around a provider's block, and winnings can be confiscated (§4.3). Only play where online gambling is legal for you." },
  ],
  faq: [
    { q: "Does BitStarz require KYC?", a: "Not to sign up or deposit. It can ask for ID before any withdrawal, with no amount stated." },
    { q: "What documents does BitStarz ask for?", a: "Photo ID, proof of address no older than 90 days, and proof of payment." },
    { q: "Does BitStarz have a withdrawal limit?", a: "No fixed cap in the terms, but large wins may be paid in monthly instalments." },
    { q: "Can I play BitStarz from the US?", a: "No. The US is on its restricted-country list." },
  ],
  sources: [
    { name: "BitStarz: terms (§3, §4, §7, §8)", url: "https://www.bitstarz.com/terms" },
  ],
};
