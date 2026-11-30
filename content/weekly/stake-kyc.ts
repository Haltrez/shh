import type { Guide } from "../types";

export const guide: Guide = {
  slug: "stake-kyc",
  title: "Does Stake Ask for ID at Withdrawal? Stake KYC",
  h1: "Does Stake ask for ID at withdrawal?",
  description:
    "Stake needs a verified email to withdraw and can request documents at any time. Reviews report ID before the first withdrawal. What Stake's own pages say.",
  updated: "2026-11-30",
  category: "Casino know-how",
  relatedGuides: ["bc-game-kyc", "roobet-kyc", "what-is-kyc-at-casinos"],
  relatedReviews: [],
  body: [
    { type: "p", text: "Stake requires a verified email before you can make a crypto withdrawal, and says its compliance team can request any documentation at any time. Stake's own pages don't give a fixed amount; several reviews report that government ID is required before the first withdrawal." },
    { type: "h2", text: "What Stake's own pages say" },
    { type: "table", head: ["Rule", "Source"], rows: [["Your email must be verified before you can make a crypto withdrawal.", "Stake help centre: how to make a withdrawal"], ["Stake's compliance team reserves the right to request any documentation at any given time.", "Stake help centre: proof of identity"]], note: "Checked 20 November 2026." },
    { type: "h2", text: "What reviews report" },
    { type: "p", text: "Several third-party reviews describe tiered verification: government ID (Level 2) before the first withdrawal, and proof of address or source of funds (Levels 3 and 4) on request. That isn't stated as a fixed rule on Stake's own pages, so treat it as reported, not confirmed." },
    { type: "h2", text: "What that means for you" },
    { type: "list", items: ["Expect to verify your email before any withdrawal.", "Be ready for an ID request before or at your first withdrawal.", "Larger or unusual activity can lead to proof of address or source-of-funds checks."] },
    { type: "h2", text: "If you want less verification" },
    { type: "p", text: "No licensed casino promises never to ask for ID, but some only ask in narrower cases. Our KYC data table shows, for each casino we track, when it can ask and whether it states a trigger amount." },
    { type: "caveat", text: "Heads-up: Stake restricts many countries, including the US for stake.com. Using a VPN to get around a casino's country block breaks its terms and can cost you your winnings. Only play where online gambling is legal for you." },
  ],
  faq: [
    { q: "Does Stake require KYC to withdraw?", a: "Stake requires a verified email to withdraw and can request documents at any time. Reviews report ID before the first withdrawal." },
    { q: "What documents does Stake accept?", a: "Its help centre lists acceptable proof-of-identity documents; its compliance team can ask for any documentation." },
    { q: "Is there a Stake alternative with less KYC?", a: "See our Stake alternatives page and the KYC data table for casinos that only ask in narrower cases." },
  ],
  sources: [
    { name: "Stake help: how to make a crypto withdrawal", url: "https://help.stake.com/en/articles/5091165-crypto-how-to-make-a-withdrawal" },
    { name: "Stake help: proof of identity, acceptable documentation", url: "https://help.stake.com/en/articles/5886574-proof-of-identity-acceptable-documentation" },
    { name: "Sportsgambler: Stake verification (third-party report)", url: "https://www.sportsgambler.com/review/stake/verification/" },
  ],
};
