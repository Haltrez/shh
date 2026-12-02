import type { Guide } from "../types";

export const guide: Guide = {
  slug: "mirax-withdrawal-time",
  title: "Mirax Withdrawal Time: How Fast It Pays (Tested)",
  h1: "Mirax Casino withdrawal time: how fast does it pay?",
  description:
    "Our test withdrawals from Mirax Casino arrived in 3 to 5 minutes. The weekly and monthly caps, what can hold a payout, and how to withdraw without delays.",
  updated: "2026-12-02",
  category: "Casino know-how",
  casino: "mirax",
  relatedGuides: ["mirax-kyc", "how-to-withdraw-crypto", "crypto-casino-withdrawal-pending"],
  relatedReviews: ["mirax"],
  body: [
    { type: "p", text: "Our test withdrawals from Mirax Casino arrived in 3 to 5 minutes. The blockchain part of a crypto payout takes seconds to minutes; any longer wait is the casino's own review. With Mirax, the two things that slow a payout are its €2,000 KYC threshold and its weekly and monthly caps." },
    { type: "h2", text: "Our test" },
    { type: "table", head: ["", "Result"], rows: [["Payout time in our tests", "3 to 5 minutes"], ["What it depends on", "The coin and network you choose, and whether a check is triggered"]], note: "Tested by us, November 2026. One test is a data point, not a guarantee." },
    { type: "h2", text: "Limits" },
    { type: "table", head: ["Rule", "What the terms say"], rows: [["Minimum withdrawal", "€20"], ["Weekly maximum", "€10,000 (0.14 BTC on 2 Dec 2026)"], ["Monthly maximum", "€40,000 (0.56 BTC on 2 Dec 2026)"], ["Large balances", "Over €40,000 may be paid in monthly instalments of up to €40,000 (§10)"]], note: "From Mirax Casino's terms (effective 15 June 2026), checked 2 December 2026." },
    { type: "h2", text: "What can hold a withdrawal" },
    { type: "list", items: ["KYC: mandatory once your cumulative payments reach €2,000 (§10), and possible before any withdrawal (§9)", "A phone call: withdrawals can be paused until your account is verified (§14)", "An active bonus with wagering left to complete", "Network congestion on slower chains such as Bitcoin"] },
    { type: "h2", text: "The caps are the real limit" },
    { type: "p", text: "Mirax pays quickly, but €10,000 a week and €40,000 a month (the terms convert these into your currency) means a big win comes out over many weeks. If you play for high stakes, the caps matter more than the speed." },
    { type: "h2", text: "How to get paid fastest" },
    { type: "list", items: ["Use a fast, cheap network: USDT on TRC20, Litecoin or Solana usually confirm in minutes.", "Finish or decline any bonus before you request a withdrawal.", "Withdraw to your own wallet, and check the first and last characters of the address.", "If you'll pass €2,000 in payments, verify before a large withdrawal rather than during it."] },
    { type: "caveat", text: "Heads-up: Mirax's terms prohibit using a VPN to get around a game provider's block (§4). Only play where online gambling is legal for you." },
  ],
  faq: [
    { q: "How long do Mirax withdrawals take?", a: "Our test withdrawals arrived in 3 to 5 minutes." },
    { q: "What is Mirax's withdrawal limit?", a: "€10,000 a week and €40,000 a month, shown converted into your currency, with a €20 minimum." },
    { q: "Why is my Mirax withdrawal pending?", a: "Usually KYC (mandatory after €2,000 in payments), a verification phone call, or unfinished bonus wagering." },
  ],
  sources: [
    { name: "Mirax Casino: terms and conditions (effective 15.06.2026, §9, §10, §14)", url: "https://www.miraxcasino.com/terms-and-conditions" },
  ],
};
