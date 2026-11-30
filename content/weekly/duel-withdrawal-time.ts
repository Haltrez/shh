import type { Guide } from "../types";

export const guide: Guide = {
  slug: "duel-withdrawal-time",
  title: "Duel Withdrawal Time: How Fast It Pays (Tested)",
  h1: "Duel withdrawal time: how fast does it pay?",
  description:
    "Our test withdrawals from Duel arrived in under 3 minutes. The limits, what can hold a payout, and how to withdraw without delays.",
  updated: "2026-11-30",
  category: "Casino know-how",
  casino: "duel",
  relatedGuides: ["duel-kyc", "how-to-withdraw-crypto", "crypto-casino-withdrawal-pending"],
  relatedReviews: ["duel"],
  body: [
    { type: "p", text: "Our test withdrawals from Duel arrived in under 3 minutes. The blockchain part of a crypto payout takes seconds to minutes; any longer wait is the casino's own review. What slows a Duel withdrawal down is usually a verification request or an unfinished bonus, not the payment itself." },
    { type: "h2", text: "Our test" },
    { type: "table", head: ["", "Result"], rows: [["Payout time in our tests", "under 3 minutes"], ["What it depends on", "The coin and network you choose, and whether a check is triggered"]], note: "Tested by us, November 2026. One test is a data point, not a guarantee." },
    { type: "h2", text: "Limits" },
    { type: "table", head: ["Rule", "What the terms say"], rows: [["Published limits", "None: the minimum and fee are shown in the withdrawal form"], ["Duel's own fees", "\"Duel does not profit from deposit or withdrawal fees\"; network or processing fees are yours"], ["Bonus wagering", "None: no welcome bonus; rakeback is withdrawable straight away"]], note: "From Duel's Terms of Service (updated 3 November 2026), checked 25 November 2026." },
    { type: "h2", text: "What can hold a withdrawal" },
    { type: "list", items: ["A KYC request: Duel reserves the right to request KYC before processing a withdrawal (Deposits & Withdrawals)", "An active bonus with wagering left to complete", "Withdrawing to a different method or address than you deposited with", "Network congestion on slower chains such as Bitcoin"] },
    { type: "h2", text: "No bonus to clear" },
    { type: "p", text: "Because Duel runs no deposit bonus, there's no wagering standing between you and a withdrawal. Its 50% instant rakeback on slots is withdrawable the moment it's credited." },
    { type: "h2", text: "How to get paid fastest" },
    { type: "list", items: ["Use a fast, cheap network: USDT on TRC20, Litecoin or Solana usually confirm in minutes.", "Finish or decline any bonus before you request a withdrawal.", "Withdraw to your own wallet, and check the first and last characters of the address.", "If you'd be willing to verify, do it before a large withdrawal rather than during it."] },
    { type: "caveat", text: "Heads-up: Duel doesn't accept players from the US, UK, Spain, Germany, France, the Netherlands, Australia, Venezuela and other listed countries. Only play where online gambling is legal for you." },
  ],
  faq: [
    { q: "How long do Duel withdrawals take?", a: "Our test withdrawal arrived in under 3 minutes." },
    { q: "Does Duel charge withdrawal fees?", a: "Duel says it doesn't profit from withdrawal fees; network or processing fees are yours." },
    { q: "Why is my Duel withdrawal pending?", a: "Most likely a KYC request, which Duel can make before processing a withdrawal." },
  ],
  sources: [
    { name: "Duel: Terms of Service (updated 03.11.2026)", url: "https://duel.com/policies/tos" },
  ],
};
