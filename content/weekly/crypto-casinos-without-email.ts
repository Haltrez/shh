import type { Guide } from "../types";

export const guide: Guide = {
  slug: "crypto-casinos-without-email",
  title: "Crypto Casinos You Can Join Without an Email",
  h1: "Crypto casinos you can join without an email",
  description:
    "MetaWin uses wallet connect, Duel needs only a username, Cashy takes a Web3 wallet. Crypto casinos with no email to join, and what they can still ask.",
  updated: "2026-11-30",
  category: "Casino know-how",
  relatedGuides: ["duel-kyc", "is-crypto-gambling-anonymous", "crypto-wallet-for-gambling"],
  relatedReviews: [],
  body: [
    { type: "p", text: "Three of the casinos we rank let you sign up without giving an email: MetaWin (connect a crypto wallet, no form), Duel (username and password; email optional) and Cashy (sign up with a Web3 wallet). All three can still ask for ID later under their terms." },
    { type: "h2", text: "How each one signs you up" },
    { type: "table", head: ["Casino", "Sign-up", "Can ask for ID later?"], rows: [["MetaWin", "Connect a crypto wallet; no sign-up form", "Yes, at its discretion (§10.0.4)"], ["Duel", "Username and password; email optional; Google or Steam login available", "Yes, before processing a withdrawal"], ["Cashy", "Email or Web3 wallet", "Yes, before any withdrawal (§8.7.4)"]], note: "From each casino's own terms and sign-up flow, checked November 2026." },
    { type: "h2", text: "Why skip the email?" },
    { type: "p", text: "An email is a link back to you: it's usually tied to your name, other accounts and your phone. Not giving one means one less piece of personal data in the casino's database, and one less thing to leak in a breach." },
    { type: "h2", text: "What you give up" },
    { type: "list", items: ["Account recovery: without an email, losing your password or wallet can mean losing the account.", "Notices: you won't get emails about terms changes or withdrawals.", "With wallet sign-up, your account is tied to that wallet address, which is public on the blockchain."] },
    { type: "h2", text: "Do it safely" },
    { type: "list", items: ["Use a separate wallet just for gambling, funded with only what you plan to play with.", "Store your password in a password manager, and back up the wallet's seed phrase on paper.", "If you'd rather keep recovery, use a separate email you use for nothing else."] },
    { type: "caveat", text: "Heads-up: skipping the email isn't anonymity. The exchange you bought crypto from knows who you are, and any of these casinos can ask for ID in specific cases." },
  ],
  faq: [
    { q: "Can I sign up to a crypto casino without email?", a: "Yes. MetaWin uses wallet connect, Duel needs only a username and password, and Cashy accepts a Web3 wallet." },
    { q: "Is a wallet-only casino anonymous?", a: "No. Your wallet address is public, the exchange knows your identity, and the casino can still ask for ID." },
    { q: "What happens if I lose access without an email?", a: "You may not be able to recover the account, so back up your password and wallet seed phrase." },
  ],
  sources: [
    { name: "MetaWin: terms (§10.0.4)", url: "https://metawin.com/terms-and-conditions" },
    { name: "Duel: Terms of Service", url: "https://duel.com/policies/tos" },
    { name: "Cashy: terms (§8.7.4)", url: "https://cashy.com/terms-and-conditions" },
  ],
};
