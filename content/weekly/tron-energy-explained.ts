import type { Guide } from "../types";

export const guide: Guide = {
  slug: "tron-energy-explained",
  title: "Tron Energy and Bandwidth: Why USDT Needs TRX",
  h1: "Tron energy and bandwidth: why USDT transfers need TRX",
  description:
    "Sending USDT on Tron uses energy and bandwidth. Without enough, TRX is burned to cover it; with no TRX the transfer fails. How it works and what to keep.",
  updated: "2027-01-04",
  publishAt: "2027-01-04",
  category: "Crypto basics",
  relatedGuides: ["how-to-buy-usdt-trc20", "usdt-trc20-vs-erc20", "sent-crypto-wrong-network"],
  relatedReviews: [],
  body: [
    {
      type: "p",
      text: "Every USDT transfer on Tron (TRC20) uses two network resources: bandwidth and energy. If your wallet doesn't have enough of them, the network burns some of your TRX to pay instead. If you have no TRX at all, the transfer fails. That's why a wallet holding only USDT can't send it.",
    },
    { type: "h2", text: "Bandwidth and energy, in plain terms" },
    {
      type: "table",
      head: ["Resource", "What it pays for", "How you get it"],
      rows: [
        ["Bandwidth", "The size of the transaction: every transfer uses some", "A small free allowance that refreshes daily, or by staking TRX"],
        ["Energy", "Running a smart contract: USDT is one, so every USDT transfer uses energy", "Staking TRX, renting it from a provider, or paying in TRX burned at send time"],
      ],
      note: "Plain TRX transfers only need bandwidth. Token transfers such as USDT need both.",
    },
    { type: "h2", text: "What happens when you send USDT" },
    {
      type: "list",
      ordered: true,
      items: [
        "Your wallet checks how much bandwidth and energy the transfer needs.",
        "It uses any free or staked resources you have first.",
        "Whatever is missing is paid by burning TRX from your balance.",
        "If there isn't enough TRX to cover it, the transfer is rejected and the USDT stays put.",
      ],
    },
    { type: "h2", text: "How much TRX to keep" },
    {
      type: "p",
      text: "The cost of a USDT transfer changes with network conditions and with whether the receiving address has held USDT before, so there's no single number. Most wallets show the estimated cost before you confirm. Keep enough TRX for a few transfers, and check the estimate each time rather than relying on a figure from last month.",
    },
    { type: "h2", text: "Ways to pay less" },
    {
      type: "list",
      items: [
        "Stake (freeze) TRX in your wallet to get energy and bandwidth that refresh over time. Worth it if you send USDT often.",
        "Some wallets offer energy rental: you pay a provider for the energy one transfer needs, which can cost less than burning TRX.",
        "Send fewer, larger transfers instead of many small ones.",
        "If you send rarely, simply keeping a little TRX and burning it is the easiest option.",
      ],
    },
    { type: "h2", text: "When you withdraw from an exchange" },
    {
      type: "p",
      text: "Exchanges charge their own withdrawal fee and handle the network resources themselves, so you don't need TRX to withdraw USDT from an exchange. You need it in your own wallet when you send from there, for example to a casino.",
    },
    {
      type: "caveat",
      text: "Heads-up: energy-rental and \"free TRX\" offers are a common scam lure. Only use rental built into a reputable wallet, and never connect your wallet to a site you found through an unsolicited message.",
    },
  ],
  faq: [
    { q: "Why can't I send my USDT on Tron?", a: "Most likely your wallet has no TRX. USDT transfers need energy and bandwidth, and without them the network burns TRX to pay. With no TRX, the transfer fails." },
    { q: "What is energy on Tron?", a: "A network resource used to run smart contracts. USDT on Tron is a smart contract, so every transfer uses energy." },
    { q: "How do I get energy on Tron?", a: "Stake TRX in your wallet, rent energy through a reputable wallet, or let the network burn TRX when you send." },
    { q: "Do I need TRX to receive USDT?", a: "No. Receiving costs you nothing; you need TRX only to send." },
  ],
};
