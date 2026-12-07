import type { Guide } from "../types";

export const guide: Guide = {
  slug: "how-to-cash-out-crypto-to-bank",
  title: "How to Cash Out Crypto Winnings to Your Bank",
  h1: "How to cash out crypto winnings to your bank",
  description:
    "Withdraw from the casino to your own wallet, send it to an exchange, sell, then withdraw to your bank. The steps, what slows it down and what to keep.",
  updated: "2026-12-21",
  publishAt: "2026-12-21",
  category: "Money",
  howTo: true,
  relatedGuides: ["how-to-withdraw-crypto", "crypto-gambling-taxes", "crypto-wallet-for-gambling"],
  relatedReviews: [],
  body: [
    {
      type: "p",
      text: "Withdraw your winnings from the casino to a wallet you control, send them from that wallet to an exchange account in your own name, sell for your local currency, and withdraw to your bank. Going through your own wallet first, and keeping a record of every step, is what keeps the process smooth.",
    },
    {
      type: "steps",
      steps: [
        {
          name: "Withdraw to your own wallet",
          need: "A self-custody wallet on the right network",
          text: "Use the casino's cashier to withdraw to your wallet, not straight to the exchange. Some exchanges screen or hold deposits that come directly from gambling sites.",
        },
        {
          name: "Pick an exchange that serves your country",
          need: "A verified exchange account",
          text: "Exchanges that pay out to banks must verify you. That's the exchange's requirement, not the casino's. Check that it supports bank withdrawals in your currency.",
        },
        {
          name: "Send from your wallet to the exchange",
          need: "The exchange's deposit address for that coin and network",
          text: "Copy the deposit address from the exchange, choose the same network in your wallet, and send a small test amount first.",
        },
        {
          name: "Sell for your currency",
          need: "The coin credited on the exchange",
          text: "Sell at market or set a limit order. Stablecoins such as USDT or USDC avoid price moves between steps; other coins can rise or fall while you wait.",
        },
        {
          name: "Withdraw to your bank",
          need: "A bank account in your own name",
          text: "Withdraw to an account in the same name as your exchange account. Bank transfers usually take from minutes to a few business days, depending on the method.",
        },
      ],
    },
    { type: "h2", text: "What can slow it down" },
    {
      type: "list",
      items: [
        "The casino: a verification request or unfinished bonus wagering can hold the first step. Check the casino's withdrawal rules before you win, not after.",
        "The exchange: large or unusual deposits can trigger source-of-funds questions. Your casino withdrawal history answers them.",
        "The bank: some banks ask about large incoming transfers from exchanges. A short, factual answer and your records are usually enough.",
        "The network: sending on the wrong network can lose the funds. The network must match on both sides.",
      ],
    },
    { type: "h2", text: "Keep these records" },
    {
      type: "table",
      head: ["Record", "Why"],
      rows: [
        ["Casino withdrawal confirmation and transaction hash", "Shows where the money came from"],
        ["Wallet-to-exchange transaction hash", "Links the casino payout to the exchange deposit"],
        ["Exchange trade confirmation", "Shows the sale price and amount"],
        ["Bank withdrawal confirmation", "Closes the trail"],
      ],
      note: "Save screenshots or exports as you go; casino and exchange histories aren't always kept forever.",
    },
    { type: "h2", text: "Taxes" },
    {
      type: "p",
      text: "Whether gambling winnings are taxed, and whether selling crypto counts as a taxable disposal, depends on where you live. Some countries tax neither, some tax one or both. This is general information, not tax advice: check your local rules or ask a tax adviser, and keep the records above either way.",
    },
    {
      type: "caveat",
      text: "Heads-up: cashing out isn't private. Your exchange knows who you are, and your bank sees the transfer. Plan for that, and only gamble with money you can afford to lose.",
    },
  ],
  faq: [
    { q: "Can I withdraw crypto from a casino straight to my bank?", a: "Not usually. Crypto casinos pay out in crypto, so you withdraw to a wallet, sell on an exchange, then withdraw to your bank." },
    { q: "Why not send casino winnings straight to an exchange?", a: "Some exchanges screen or hold deposits that come directly from gambling sites. Withdrawing to your own wallet first is the safer route." },
    { q: "How long does cashing out take?", a: "The crypto steps usually take minutes. The exchange sale is instant, and the bank transfer takes from minutes to a few business days." },
    { q: "Do I need ID to cash out to my bank?", a: "Yes, at the exchange. Exchanges that pay out to banks must verify their customers." },
    { q: "Are crypto gambling winnings taxed?", a: "It depends on your country. This is general information; check your local rules or a tax adviser." },
  ],
};
