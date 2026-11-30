import type { Guide } from "../types";

export const guide: Guide = {
  slug: "mirax-withdrawal-time",
  title: "Mirax Withdrawal Time: How Fast It Pays (Tested)",
  h1: "Mirax Casino withdrawal time: how fast does it pay?",
  description:
    "Our test withdrawals from Mirax Casino arrived in 3 to 5 minutes. The limits, what can hold a payout, and how to withdraw without delays.",
  updated: "2026-11-30",
  category: "Casino know-how",
  casino: "mirax",
  relatedGuides: ["mirax-kyc", "how-to-withdraw-crypto", "crypto-casino-withdrawal-pending"],
  relatedReviews: ["mirax"],
  body: [
    { type: "p", text: "Our test withdrawals from Mirax Casino arrived in 3 to 5 minutes. The blockchain part of a crypto payout takes seconds to minutes; any longer wait is the casino's own review. What slows a Mirax withdrawal down is usually a verification request or an unfinished bonus, not the payment itself." },
    { type: "h2", text: "Our test" },
    { type: "table", head: ["", "Result"], rows: [["Payout time in our tests", "3 to 5 minutes"], ["What it depends on", "The coin and network you choose, and whether a check is triggered"]], note: "Tested by us, November 2026. One test is a data point, not a guarantee." },
    { type: "h2", text: "Limits" },
    { type: "table", head: ["Rule", "What the terms say"], rows: [["Minimum withdrawal", "€20"], ["Weekly maximum", "€10,000 per rolling week"], ["Monthly maximum", "€40,000 (§11.1, §11.8)"]], note: "From Mirax Casino's terms, checked 17 November 2026." },
    { type: "h2", text: "What can hold a withdrawal" },
    { type: "list", items: ["Identity verification: Mirax can verify you before any withdrawal, and requests stay pending until it's done (§8.4, §11.2)", "An active bonus with wagering left to complete", "Withdrawing to a different method or address than you deposited with", "Network congestion on slower chains such as Bitcoin"] },
    { type: "h2", text: "Generous caps" },
    { type: "p", text: "Mirax's €10,000 weekly cap is one of the more generous among the casinos we track, so a mid-size win can come out in one go. Verification is the bigger risk to speed than the limits." },
    { type: "h2", text: "How to get paid fastest" },
    { type: "list", items: ["Use a fast, cheap network: USDT on TRC20, Litecoin or Solana usually confirm in minutes.", "Finish or decline any bonus before you request a withdrawal.", "Withdraw to your own wallet, and check the first and last characters of the address.", "If you'd be willing to verify, do it before a large withdrawal rather than during it."] },
    { type: "caveat", text: "Heads-up: Mirax's terms prohibit using a VPN to get around geographic restrictions (§3.2). Only play where online gambling is legal for you." },
  ],
  faq: [
    { q: "How long do Mirax withdrawals take?", a: "Our test withdrawals arrived in 3 to 5 minutes." },
    { q: "What is Mirax's withdrawal limit?", a: "€10,000 per rolling week and €40,000 per month, minimum €20." },
    { q: "Why is my Mirax withdrawal pending?", a: "Usually identity verification, which can include a phone or video call." },
  ],
  sources: [
    { name: "Mirax Casino: terms and conditions (§8, §11)", url: "https://www.miraxcasino.com/terms-and-conditions" },
  ],
};
