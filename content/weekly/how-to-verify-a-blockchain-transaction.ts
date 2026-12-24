import type { Guide } from "../types";

export const guide: Guide = {
  slug: "how-to-verify-a-blockchain-transaction",
  title: "How to Check a Transaction on a Block Explorer",
  h1: "How to check a crypto transaction on a block explorer",
  description:
    "Copy the transaction ID, open the explorer for the right network, and check status, confirmations, address and amount. How to read it, and what to send.",
  updated: "2027-01-07",
  publishAt: "2027-01-07",
  category: "Crypto basics",
  howTo: true,
  relatedGuides: ["crypto-casino-deposit-not-showing", "sent-crypto-wrong-network", "crypto-casino-withdrawal-pending"],
  relatedReviews: [],
  body: [
    {
      type: "p",
      text: "A block explorer is a public website that shows every transaction on a blockchain. Paste your transaction ID into the explorer for the network you used, and it tells you whether the transfer is confirmed, how many confirmations it has, which address it went to and how much arrived. It's the fastest way to settle \"did my deposit go through?\"",
    },
    {
      type: "steps",
      steps: [
        { name: "Copy the transaction ID", need: "Your wallet or exchange history", text: "Open the transfer in your wallet or exchange and copy its transaction ID, also called the hash or TXID. Many wallets have a \"view on explorer\" link that does the next step for you." },
        { name: "Open the explorer for the right network", need: "The network you actually sent on", text: "Each blockchain has its own explorer. Searching a Tron transaction on an Ethereum explorer finds nothing, which is a common source of panic." },
        { name: "Paste and search", need: "The transaction ID", text: "Paste the ID into the explorer's search box. If it finds nothing on the right network, the transfer may never have been broadcast; check your wallet again." },
        { name: "Read the four key fields", need: "The transaction page", text: "Check status, confirmations, the receiving address and the amount or token. The section below explains what each one means." },
        { name: "Send support the link if needed", need: "The explorer page URL", text: "If the casino hasn't credited a confirmed deposit, send its support the explorer link and your username. That's usually all they need." },
      ],
    },
    { type: "h2", text: "Which explorer for which network" },
    {
      type: "table",
      head: ["Network", "Commonly used explorers"],
      rows: [
        ["Bitcoin", "mempool.space, Blockchair"],
        ["Ethereum (ERC20)", "Etherscan"],
        ["Tron (TRC20)", "Tronscan"],
        ["Solana", "Solscan, Solana Explorer"],
        ["Litecoin", "Blockchair, Litecoin Space"],
        ["BNB Smart Chain", "BscScan"],
      ],
      note: "Use the explorer your wallet links to when it offers one. Bookmark the real site; fake explorers exist.",
    },
    { type: "h2", text: "What the fields mean" },
    {
      type: "table",
      head: ["Field", "What to look for"],
      rows: [
        ["Status", "Success or confirmed means it's done on-chain. Pending means it's waiting to be included. Failed means it didn't go through, though a network fee may still have been charged."],
        ["Confirmations", "How many blocks have been added since. Casinos credit after their own required number, so a confirmed transfer can still be a few minutes from showing in your balance."],
        ["To address", "Must match the deposit address the casino gave you, character for character."],
        ["Amount and token", "Check the coin or token and the amount. For USDT, check it was sent as the token you meant on that network."],
        ["Fee", "What the network charged. Useful if a transfer was more expensive than expected."],
      ],
    },
    { type: "h2", text: "Common situations" },
    {
      type: "list",
      items: [
        "Confirmed, right address, but not credited: contact the casino with the explorer link. It's usually a crediting delay or a missing memo.",
        "Pending for a long time on Bitcoin: the fee was low for current demand. It usually confirms later; some wallets let you speed it up.",
        "Confirmed to the wrong address or network: see our guide on crypto sent on the wrong network.",
        "Not found at all: you may be on the wrong explorer, or the transfer was never sent.",
      ],
    },
    {
      type: "caveat",
      text: "Heads-up: explorers are public, so anyone with your transaction ID or address can see that transfer and your address's history. Share explorer links only with the casino's own support, never in public chats.",
    },
  ],
  faq: [
    { q: "What is a transaction ID?", a: "A unique code for one blockchain transfer, also called a hash or TXID. You find it in your wallet or exchange history." },
    { q: "My deposit is confirmed but not in my casino balance. What now?", a: "Wait for the casino's required confirmations, then send its support the explorer link and your username." },
    { q: "Why can't the explorer find my transaction?", a: "Most often you're on the explorer for a different network. Check which network you actually sent on." },
    { q: "Is it safe to share an explorer link?", a: "With the casino's own support, yes. Avoid posting it publicly, since it reveals your address and its history." },
  ],
};
