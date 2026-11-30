import type { Guide } from "../types";

export const guide: Guide = {
  slug: "cashy-withdrawal-time",
  title: "Cashy Withdrawal Time: How Fast It Pays (Tested)",
  h1: "Cashy withdrawal time: how fast does it pay?",
  description:
    "Our test withdrawals from Cashy arrived in 3 to 5 minutes. The limits, what can hold a payout, and how to withdraw without delays.",
  updated: "2026-11-30",
  category: "Casino know-how",
  casino: "cashy",
  relatedGuides: ["cashy-kyc", "how-to-withdraw-crypto", "crypto-casino-withdrawal-pending"],
  relatedReviews: ["cashy"],
  body: [
    { type: "p", text: "Our test withdrawals from Cashy arrived in 3 to 5 minutes. The blockchain part of a crypto payout takes seconds to minutes; any longer wait is the casino's own review. What slows a Cashy withdrawal down is usually a verification request or an unfinished bonus, not the payment itself." },
    { type: "h2", text: "Our test" },
    { type: "table", head: ["", "Result"], rows: [["Payout time in our tests", "3 to 5 minutes"], ["What it depends on", "The coin and network you choose, and whether a check is triggered"]], note: "Tested by us, November 2026. One test is a data point, not a guarantee." },
    { type: "h2", text: "Limits" },
    { type: "table", head: ["Rule", "What the terms say"], rows: [["Fixed cap", "None stated"], ["Big wins", "May be paid in monthly instalments (§8.7.3)"], ["Large wins", "Verified with the game provider (§8.7.8)"]], note: "From Cashy's terms, checked 17 November 2026." },
    { type: "h2", text: "What can hold a withdrawal" },
    { type: "list", items: ["An ID request: Cashy can verify you before any withdrawal (§8.7.4), and won't pay until you provide documents (§7.4)", "An active bonus with wagering left to complete", "Withdrawing to a different method or address than you deposited with", "Network congestion on slower chains such as Bitcoin"] },
    { type: "h2", text: "Fast, with one caveat" },
    { type: "p", text: "Cashy's payouts are quick and it sets no fixed weekly cap. The caveat is KYC on request: there's no amount that triggers it, so any withdrawal can be paused for documents." },
    { type: "h2", text: "How to get paid fastest" },
    { type: "list", items: ["Use a fast, cheap network: USDT on TRC20, Litecoin or Solana usually confirm in minutes.", "Finish or decline any bonus before you request a withdrawal.", "Withdraw to your own wallet, and check the first and last characters of the address.", "If you'd be willing to verify, do it before a large withdrawal rather than during it."] },
    { type: "caveat", text: "Heads-up: Cashy's terms prohibit using a VPN to get around a provider's block (§4.3). Only play where online gambling is legal for you." },
  ],
  faq: [
    { q: "How long do Cashy withdrawals take?", a: "Our test withdrawals arrived in 3 to 5 minutes." },
    { q: "Does Cashy have a withdrawal limit?", a: "No fixed cap in its terms; large wins may be paid in monthly instalments." },
    { q: "Why is my Cashy withdrawal pending?", a: "Usually an ID request or unfinished bonus wagering." },
  ],
  sources: [
    { name: "Cashy: terms and conditions (§7, §8)", url: "https://cashy.com/terms-and-conditions" },
  ],
};
