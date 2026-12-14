import type { Guide } from "../types";

export const guide: Guide = {
  slug: "what-documents-do-casinos-ask-for",
  title: "What Documents Do Crypto Casinos Ask For in KYC?",
  h1: "What documents do crypto casinos ask for in KYC?",
  description:
    "Usually photo ID, proof of address no older than 90 days and proof of payment; sometimes source of funds or a video call. What each casino's terms list.",
  updated: "2026-12-28",
  publishAt: "2026-12-28",
  category: "Casino know-how",
  relatedGuides: ["what-is-kyc-at-casinos", "crypto-casinos-kyc-limit", "how-to-withdraw-crypto"],
  relatedReviews: [],
  body: [
    {
      type: "p",
      text: "When a crypto casino asks you to verify, it usually wants three things: a photo ID, proof of address no older than 90 days, and proof that you own the payment method or wallet you used. Larger or unusual activity can add source-of-funds documents, and some casinos may ask for a video call.",
    },
    { type: "h2", text: "The usual three" },
    {
      type: "table",
      head: ["Document", "What counts", "Common reasons it's rejected"],
      rows: [
        ["Photo ID", "Passport, national ID card or driver's licence", "Expired, cropped, blurry, or the name doesn't match the account"],
        ["Proof of address", "A utility bill or bank statement, usually no older than 90 days", "Too old, a different address from the account, or a screenshot instead of the full document"],
        ["Proof of payment", "A card photo with middle digits covered, or a screenshot showing you control the wallet or account", "Belongs to someone else, or doesn't show your name"],
      ],
    },
    { type: "h2", text: "What the casinos we rank list" },
    {
      type: "table",
      head: ["Casino", "What its terms list"],
      rows: [
        ["7Bit Casino", "Photo ID, proof of address no older than 90 days, proof of payment; possible video call (§8.12)"],
        ["Mirax Casino", "Photo ID, proof of address no older than 90 days, proof of payment, source of funds; video, biometric or liveness checks possible (§9)"],
        ["Cashy", "KYC documents on request, without which it won't pay out (§7.4); possible phone call (§8.7.11)"],
        ["BitStarz", "Photo ID, proof of address no older than 90 days, proof of payment (§7.4)"],
        ["MetaWin", "ID, proof of address and proof of funds, at its discretion (§10.0.4)"],
        ["Duel", "Identity and document checks run with Checkin.com (Data & Privacy)"],
      ],
      note: "From each casino's own terms, last re-checked 2 December 2026. When each casino asks is on our KYC data page.",
    },
    { type: "h2", text: "When source of funds comes up" },
    {
      type: "p",
      text: "Source-of-funds or source-of-wealth checks usually come with large deposits, large withdrawals or activity that doesn't fit your history. Casinos ask because their licence and payment partners require anti-money-laundering checks. Typical evidence is a payslip, a bank statement, or exchange records showing where the crypto came from.",
    },
    { type: "h2", text: "How to get through it quickly" },
    {
      type: "list",
      ordered: true,
      items: [
        "Use the same name, address and date of birth on your account as on your documents.",
        "Upload full, uncropped photos in good light; all four corners of the ID should be visible.",
        "Use a recent bill or statement, and check the date before you upload.",
        "Keep your exchange records: they answer most source-of-funds questions.",
        "Upload once and reply to the casino's support ticket rather than re-sending the same files.",
      ],
    },
    {
      type: "caveat",
      text: "Heads-up: only upload documents in the casino's own verification page, never by email or chat to someone who contacts you first. Fake 'verification' requests are a common way to steal ID documents.",
    },
  ],
  faq: [
    { q: "What documents do crypto casinos ask for?", a: "Usually a photo ID, proof of address no older than 90 days and proof of payment. Some also ask for source of funds or a video call." },
    { q: "Can I use a driver's licence?", a: "Most casinos accept a passport, national ID card or driver's licence. Check the casino's verification page for its list." },
    { q: "How long does casino verification take?", a: "Often hours to a few days. Some terms allow much longer: 7Bit and Mirax both mention up to 30 working days." },
    { q: "What happens if I don't send the documents?", a: "The casino can usually hold the withdrawal or restrict the account under its terms. Decide before you deposit whether you'd verify." },
  ],
};
