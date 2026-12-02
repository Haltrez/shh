import type { Casino } from "@/lib/types";

/**
 * Partner casinos.
 *
 * Fact fields (`kyc`, `licence`, `vpnRule`…) are `Sourced<T>` and link to the casino's OWN
 * terms, with the section number in the text. `reported` holds third-party or casino-supplied
 * info that isn't in published terms (e.g. coins from a review, KoalaBet's direct confirmation).
 *
 * Re-check monthly and bump `lastChecked`. PlayAmo was dropped (KYC too heavy for this site).
 */
const CHECKED = "2026-11-17";
const PAYOUT = { value: 5, label: "3–5 min", note: "Our test withdrawals arrived in 3 to 5 minutes." };

const CASHY_TERMS = "https://cashy.com/terms-and-conditions";
const MIRAX_TERMS = "https://www.miraxcasino.com/terms-and-conditions";
const SEVENBIT_TERMS = "https://7bitcasino.com/terms-and-conditions";
const BITSTARZ_TERMS = "https://www.bitstarz.com/terms";
const METAWIN_TERMS = "https://metawin.com/terms-and-conditions";
const KOALABET_TERMS = "https://koalabet.io/policy/terms-of-service";
const DUEL_TERMS = "https://duel.com/policies/tos";
const KOALABET_WITHDRAWALS = "https://koalabet.io/policy/withdrawal-policy";
const KOALABET_RG = "https://koalabet.io/policy/responsible-gambling";
const METAWIN_FAQ = "https://metawin.com/faq";

/** Cashy and BitStarz share an operator (Gareton B.V.) and near-identical restricted lists. */
const GARETON_RESTRICTED = ["US", "PR", "GB", "GR", "NL", "ES", "FR", "BE", "PT", "PL", "RU", "BR", "CW", "+ more"];

export const casinos: Casino[] = [
  {
    slug: "koalabet",
    name: "KoalaBet",
    latam: true, // all LatAm countries accepted, confirmed with the partner (Nov 2026)
    featured: true, // paid placement: shown with the "Featured" label
    kycThreshold: "$5,000 in deposits or withdrawals (confirmed by KoalaBet)",
    priority: 2,
    logo: "/logos/koalabet.svg",
    logoAspect: 1,
    logoIsMark: true,
    affiliateUrl: "https://click.koalabetaffiliates.com/redirect.aspx?pid=2408&lpid=8&bid=1479",
    lastChecked: null,
    payoutMinutes: PAYOUT,
    offer: { text: "Welcome bonus up to $700" },
    // Facts below: KoalaBet Terms of Service (updated 25.08.2026), Withdrawal Policy and footer, read 2026-11-21.
    licence: {
      value: "Anjouan (Comoros), licence ALSI-202508036-FI1 (3-102-970462 SRL, Costa Rica)",
      source: KOALABET_TERMS,
    },
    vpnRule: {
      value: "You may not use a VPN, proxy or similar service that masks your real location (§3.4).",
      source: KOALABET_TERMS,
    },
    restrictedCountries: {
      value: ["AT", "FR", "DE", "NL", "ES", "KM", "GB", "US", "FATF blacklist", "+ more"],
      source: KOALABET_TERMS,
    },
    coins: { value: ["BTC", "USDT", "USDC", "ETH", "XRP", "TRX", "LTC", "DOGE", "SOL"], source: KOALABET_TERMS },
    withdrawalLimits: {
      value: "€10,000 per month (€5,000 if your balance is 10x your total deposits); minimum $15 per the Withdrawal Policy",
      source: KOALABET_WITHDRAWALS,
    },
    responsibleTools: {
      value: ["Self-exclusion for at least 6 months", "7-day cooling-off period", "Self-exclusion by email takes effect within 24 hours (Terms §6.9)"],
      source: KOALABET_RG,
    },
    verdict:
      "KoalaBet needs no KYC for everyday play: no ID to sign up, deposit or withdraw until you pass $5,000 in deposits or withdrawals. Above that it asks for basic personal information. Withdrawals landed in 3 to 5 minutes in our tests.",
    pros: [
      "No KYC below $5,000 in deposits or withdrawals",
      "Above $5,000, only basic information is asked for",
      "Payouts in 3–5 minutes in our tests",
      "9 coins, including BTC, USDT, USDC, SOL and LTC",
      "Welcome bonus up to $700",
    ],
    cons: [
      "Basic information is required once you pass $5,000",
      "Monthly withdrawal cap of €10,000",
      "Bonus terms apply; read them before opting in",
    ],
    reported: {
      level: "none",
      confirmed: true,
      summary: "No KYC until you pass $5,000 in deposits or withdrawals. Above that, basic information is asked for.",
      detail: [
        "Below $5,000: no ID or personal details to sign up, deposit or withdraw.",
        "Above $5,000 in deposits or withdrawals: KoalaBet asks for basic personal information.",
      ],
      sources: [{ name: "KoalaBet" }],
      asOf: CHECKED,
    },
  },
  {
    slug: "metawin",
    name: "MetaWin",
    latam: true, // all LatAm countries accepted, confirmed with the partner (Nov 2026)
    priority: 1,
    logo: "/logos/metawin.svg",
    logoAspect: 7,
    affiliateUrl: "https://affiliates-link.metawin.com/XWar0Wbz?campaign=Shh",
    lastChecked: "2026-11-20",
    payoutMinutes: {
      value: 1,
      label: "~10 seconds",
      note: "Our test withdrawal arrived in about 10 seconds. MetaWin says some withdrawals can take up to 24 hours.",
    },
    walletSignup: { value: true, source: METAWIN_FAQ },
    licence: {
      value: "Anjouan (Comoros), licence ALSI-202602025-FI1 (Rivolo Limited, Nevis)",
      source: METAWIN_TERMS,
    },
    kyc: {
      level: "on-request",
      summary: "No sign-up form: connect a crypto wallet and play. MetaWin can ask for ID at its discretion, with no amount stated.",
      signup: {
        value: "No registration form: connect a wallet (MetaMask, Phantom, WalletConnect and others), or sign up with email or Google.",
        source: METAWIN_FAQ,
      },
      withdrawal: {
        value: "Withdrawals are approved instantly in normal cases; MetaWin can hold them for identity, source-of-funds or anti-fraud checks (§5.3).",
        source: METAWIN_TERMS,
      },
      triggers: {
        value: [
          "KYC at MetaWin's sole discretion: ID, proof of address, proof of funds (§10.0.4)",
          "Identity, source-of-funds or anti-fraud checks on deposits and withdrawals (§5.3)",
          "Changing your registered personal details (§4.1)",
          "Enhanced checks for sportsbook users (§10.0.5)",
        ],
        source: METAWIN_TERMS,
      },
    },
    vpnRule: {
      value: "Using a VPN or proxy to hide your real location from a restricted jurisdiction breaches the terms (§2.1).",
      source: METAWIN_TERMS,
    },
    restrictedCountries: { value: ["US", "GB", "DE", "NL", "AU", "+ more"], source: METAWIN_FAQ },
    coins: {
      value: ["BTC", "ETH", "SOL", "USDT", "USDC", "LTC", "DOGE", "BNB", "TRX", "XRP"],
      source: METAWIN_FAQ,
    },
    minDepositUsd: { value: 5, source: METAWIN_FAQ },
    withdrawalLimits: {
      value: "From $10,000 net per 24 hours at the entry tier, higher for VIP tiers; $2.50 fee per withdrawal",
      source: METAWIN_FAQ,
    },
    verdict:
      "MetaWin is one of the most private ways to play: there's no sign-up form at all, you just connect a crypto wallet. It takes 14 coins across major chains, runs provably fair competitions on-chain, and our test withdrawal arrived in about 10 seconds. There's no welcome bonus, so there are no wagering conditions to clear. Like most casinos, its terms let it ask for ID at its discretion.",
    kycInPractice: [
      "There's no registration form. Connect MetaMask, Phantom or one of 300+ wallets via WalletConnect and you can play straight away; email and Google sign-up are optional.",
      "The terms reserve the right to request ID, proof of address and proof of funds at MetaWin's sole discretion, and to hold transactions during identity or source-of-funds checks. No threshold is published. MoonPay, the card on-ramp, has its own ID check, but only if you choose to buy crypto through it.",
    ],
    pros: [
      "No sign-up form: connect a wallet and play",
      "Provably fair: competitions verifiable on-chain, game providers independently tested",
      "14 coins, including BTC, ETH, SOL, USDT, USDC and LTC",
      "Fastest payout we've tested: about 10 seconds",
      "Low minimum deposit: 5 USDT",
      "No welcome bonus, so no bonus wagering conditions holding your withdrawals",
    ],
    cons: [
      "Terms allow ID checks at MetaWin's discretion, with no threshold stated",
      "Deposits must be wagered once before you can withdraw them",
      "$2.50 fee on every withdrawal",
      "Anjouan licence offers less recourse than stricter regulators",
    ],
    scores: { kycSignup: 5, kycTriggers: 2, payoutSpeed: 5, coinChoice: 5, termsClarity: 3 },
  },
  {
    slug: "7bit",
    name: "7Bit Casino",
    kycThreshold: "About 0.03 BTC in total payments: a fixed amount the terms convert into your currency (32 mBTC on 2 Dec 2026) (§9.2)",
    logo: "/logos/7bit.svg",
    logoAspect: 1.8,
    affiliateUrl: "https://7bit.partners/piymfrjsr",
    lastChecked: "2026-12-02",
    payoutMinutes: PAYOUT,
    offer: { text: "325% up to 5.25 BTC + 250 free spins welcome pack", freeSpins: true },
    licence: { value: "Curaçao Gaming Authority, OGL/2023/147/0081 (Kika Technology B.V.)", source: SEVENBIT_TERMS },
    kyc: {
      level: "on-request",
      summary: "No ID to start. ID becomes mandatory once your total payments reach a fixed amount, about 0.03 BTC (32 mBTC on 2 Dec 2026).",
      signup: {
        value: "No ID needed to start playing. The terms allow a KYC check at registration (§8.8), but it isn't routine.",
        source: SEVENBIT_TERMS,
      },
      withdrawal: {
        value: "ID is mandatory once your cumulative payments reach a fixed amount the terms convert into your currency: 32 mBTC on 2 December 2026 (§9.2).",
        source: SEVENBIT_TERMS,
      },
      triggers: {
        value: [
          "Cumulative payments of about 0.03 BTC (32 mBTC on 2 Dec 2026) (§9.2)",
          "Legal or risk-based thresholds, or a change of payment method or withdrawal address (§8.8)",
          "Source of funds or wealth where required (§8.7)",
          "Possible video call (§8.12)",
        ],
        source: SEVENBIT_TERMS,
      },
    },
    vpnRule: {
      value: "Using a VPN to bypass a provider's block is prohibited and may lead to confiscation of winnings (§4.2).",
      source: SEVENBIT_TERMS,
    },
    restrictedCountries: {
      value: ["US", "GB", "NL", "FR", "ES", "PT", "IL", "HU", "PL", "CW", "CA", "AU", "GR", "RO", "SE", "BR", "CZ", "LV", "ZA", "PE", "+ more"],
      source: SEVENBIT_TERMS,
    },
    withdrawalLimits: {
      value: "Min 0.32 mBTC; 0.16 BTC per week, 0.64 BTC per month as shown on 2 Dec 2026 (fixed amounts the terms convert into your currency); bigger wins paid in monthly instalments (§9.9–9.11)",
      source: SEVENBIT_TERMS,
    },
    verdict:
      "7Bit lets you start without ID, and its terms are unusually clear about when that changes: KYC becomes mandatory once your total payments reach about 0.03 BTC. Withdrawals landed in 3 to 5 minutes in our tests, but weekly and monthly caps (0.16 BTC and 0.64 BTC in December 2026) are low for big winners.",
    kycInPractice: [
      "You can sign up and play without uploading anything. The terms allow a check at registration, but it isn't part of the normal sign-up.",
      "Once your cumulative payments reach a fixed amount (32 mBTC, about 0.03 BTC, on 2 December 2026), KYC is mandatory: photo ID, proof of address no older than 90 days, and proof of payment. Reviews can take up to 30 working days, and 7Bit may ask for a video call.",
    ],
    pros: [
      "No ID to start playing",
      "Clear KYC threshold written into the terms: about 0.03 BTC in total payments",
      "Payouts in 3–5 minutes in our tests",
      "Largest welcome pack here: 325% up to 5.25 BTC + 250 free spins",
    ],
    cons: [
      "ID is mandatory once you pass about 0.03 BTC in payments",
      "Low withdrawal caps: 0.16 BTC a week, 0.64 BTC a month (Dec 2026)",
      "KYC reviews can take up to 30 working days",
      "Bonus terms apply; read them before opting in",
    ],
    scores: { kycSignup: 5, kycTriggers: 2, payoutSpeed: 5, termsClarity: 4 },
  },
  {
    slug: "cashy",
    name: "Cashy",
    logo: "/logos/cashy.svg",
    logoAspect: 1.97,
    affiliateUrl: "https://gocashy.com/beixdsb7w",
    lastChecked: "2026-12-02",
    payoutMinutes: PAYOUT,
    offer: { text: "Exclusive 150% welcome bonus up to $3,000" },
    walletSignup: { value: true, source: "https://dotesports.com/gambling/no-verification-casinos" },
    licence: { value: "Curaçao Gaming Control Board, OGL/2024/165/0185 (Gareton B.V.)", source: CASHY_TERMS },
    kyc: {
      level: "on-request",
      summary: "Sign up with an email or a Web3 wallet, no ID. Cashy can ask for ID before paying out, and the terms set no amount.",
      signup: {
        value: "Email or Web3 wallet, no ID. Cashy reserves the right to verify identity (§3.3).",
        source: CASHY_TERMS,
      },
      withdrawal: {
        value: "If asked, you must complete KYC to get paid: without the documents, payments are blocked (§7.4).",
        source: CASHY_TERMS,
      },
      triggers: {
        value: [
          "Any withdrawal (§8.7.4)",
          "Deposits (§8.6.3)",
          "USD e-wallet withdrawals (§8.7.9)",
          "Large wins, verified with the game provider (§8.7.8)",
          "Possible phone call; withdrawals can be paused until verified (§8.7.11)",
        ],
        source: CASHY_TERMS,
      },
    },
    vpnRule: {
      value: "Using a VPN to bypass a provider's block is prohibited and may lead to confiscation of winnings (§4.3).",
      source: CASHY_TERMS,
    },
    restrictedCountries: { value: GARETON_RESTRICTED, source: CASHY_TERMS },
    withdrawalLimits: {
      value: "No fixed cap stated; substantial wins may be paid in monthly instalments (§8.7.3)",
      source: CASHY_TERMS,
    },
    verdict:
      "Cashy is easy to start: sign up with an email or a Web3 wallet, no ID. But its terms let it ask for ID before paying out, with no amount stated, so treat it as KYC on request. Withdrawals landed in 3 to 5 minutes in our tests.",
    kycInPractice: [
      "Registration needs only an email or a Web3 wallet. One review reports never being asked for ID during testing.",
      "The terms are broader than that experience: Cashy can verify you on deposits and on any withdrawal, and without KYC documents it won't pay out. No threshold amount is given.",
    ],
    pros: [
      "No ID to sign up; Web3 wallet sign-up supported",
      "Payouts in 3–5 minutes in our tests",
      "Takes BTC, ETH, USDT, SOL and DOGE",
      "No fixed withdrawal cap in the terms",
    ],
    cons: [
      "Terms allow an ID check on any withdrawal, with no threshold stated",
      "Large wins may be paid in monthly instalments",
      "Bonus terms apply; read them before opting in",
    ],
    reported: {
      level: "on-request",
      summary: "Sign up with an email or a Web3 wallet.",
      coins: ["BTC", "ETH", "USDT", "SOL", "DOGE"],
      sources: [{ name: "Dot Esports", url: "https://dotesports.com/gambling/no-verification-casinos" }],
      asOf: CHECKED,
    },
    scores: { kycSignup: 5, kycTriggers: 2, payoutSpeed: 5, coinChoice: 4, termsClarity: 3 },
  },
  {
    slug: "mirax",
    name: "Mirax Casino",
    logo: "/logos/mirax.svg",
    logoAspect: 2.09,
    affiliateUrl: "https://mirax.partners/po7jctlhu",
    // Re-checked 2026-12-02 against the terms effective 15.06.2026 (v1.0). Most clauses are unnumbered; sections cited by top-level number.
    lastChecked: "2026-12-02",
    payoutMinutes: PAYOUT,
    offer: { text: "325% up to 5 BTC + 150 free spins welcome package", freeSpins: true },
    kycThreshold: "€2,000 in cumulative payments (§10)",
    licence: {
      value: "Not named in the current terms (they refer to Curaçao law and arbitration in Curaçao)",
      source: MIRAX_TERMS,
    },
    kyc: {
      level: "on-request",
      summary: "KYC is mandatory once your payments reach €2,000 in total. The terms also allow ID checks at registration and before any withdrawal.",
      signup: {
        value: "The terms say ID and proof of address must be provided to register (§8) and that KYC may apply at registration (§9).",
        source: MIRAX_TERMS,
      },
      withdrawal: {
        value: "KYC is obligatory once cumulative payments reach €2,000 (§10); it may also apply before deposits or withdrawals (§9).",
        source: MIRAX_TERMS,
      },
      triggers: {
        value: [
          "Cumulative payments of €2,000 (§10)",
          "Registration, deposits, withdrawals, or legal or risk-based thresholds (§9)",
          "Source of funds or wealth, video, biometric or liveness checks (§9)",
          "Possible phone call; withdrawals can be paused until verified (§14)",
        ],
        source: MIRAX_TERMS,
      },
    },
    vpnRule: {
      value: "Using a VPN to get around a game provider's block is prohibited and may lead to confiscation of winnings (§4).",
      source: MIRAX_TERMS,
    },
    restrictedCountries: {
      value: ["US", "GB", "CA", "AU", "NL", "BE", "BG", "CY", "DK", "EE", "GR", "GI", "IL", "JP", "LV", "LT", "PL", "PR", "RO", "SE", "UA", "BY", "BR", "ZA", "CN", "CU", "AF", "+ more"],
      source: MIRAX_TERMS,
    },
    coins: { value: ["BTC", "ETH", "LTC", "DOGE", "XRP", "TRX", "BNB", "USDT", "USDC", "SOL"], source: MIRAX_TERMS },
    withdrawalLimits: {
      value: "Min €20; weekly and monthly caps are fixed amounts the terms convert into your currency (0.14 BTC and 0.56 BTC on 2 Dec 2026, €10,000 and €40,000 in euros); balances over €40,000 may be paid in monthly instalments (§10)",
      source: MIRAX_TERMS,
    },
    verdict:
      "Mirax's current terms are stricter than its marketing: KYC is mandatory once your payments reach €2,000 in total, and the terms also allow ID checks at registration and before any withdrawal, including video or biometric checks. Withdrawals landed in 3 to 5 minutes in our tests, and caps apply: 0.14 BTC a week and 0.56 BTC a month in December 2026 (€10,000 and €40,000 in euros).",
    kycInPractice: [
      "The terms say ID and proof of address must be provided to register and that KYC may apply at registration, before deposits or withdrawals, or at legal or risk-based thresholds.",
      "KYC becomes mandatory once your cumulative payments reach €2,000. Mirax can ask for photo ID, proof of address no older than 90 days, proof of payment, source of funds, and video, biometric or liveness checks. Reviews can take up to 30 working days.",
    ],
    pros: [
      "Clear KYC amount in the terms: €2,000 in cumulative payments",
      "Payouts in 3–5 minutes in our tests",
      "17 currencies, including BTC, USDT, SOL and LTC",
      "Big welcome package: 325% up to 5 BTC + 150 free spins",
    ],
    cons: [
      "Terms allow ID checks at registration and before any withdrawal",
      "Weekly and monthly caps: 0.14 BTC and 0.56 BTC in Dec 2026 (€10,000 / €40,000)",
      "Licence and operator not named in the current terms",
      "Bonus terms apply; read them before opting in",
    ],
    scores: { kycSignup: 3, kycTriggers: 3, payoutSpeed: 5, coinChoice: 5, termsClarity: 2 },
  },

  {
    slug: "bitstarz",
    name: "BitStarz",
    logo: "/logos/bitstarz.svg",
    logoAspect: 5.5,
    affiliateUrl: "https://bzstarz2.com/bigtntdfo",
    lastChecked: "2026-12-02",
    payoutMinutes: PAYOUT,
    offer: { text: "Up to 5 BTC + 180 free spins welcome package", freeSpins: true },
    licence: {
      value: "Curaçao Gaming Authority, OGL/2024/165/0185 (Gareton B.V., the same operator as Cashy)",
      source: BITSTARZ_TERMS,
    },
    kyc: {
      level: "on-request",
      summary: "No ID to sign up or deposit. BitStarz can ask for ID before paying out; the terms set no amount.",
      signup: {
        value: "No ID to register or deposit. BitStarz reserves the right to verify identity (§3.3, §8.6.3).",
        source: BITSTARZ_TERMS,
      },
      withdrawal: {
        value: "If asked, you must complete KYC to get paid: without the documents, payments are blocked (§7.4).",
        source: BITSTARZ_TERMS,
      },
      triggers: {
        value: [
          "Any withdrawal (§8.7.4)",
          "Deposits (§8.6.3)",
          "USD e-wallet withdrawals (§8.7.9)",
          "Large wins, verified with the game provider (§8.7.8)",
        ],
        source: BITSTARZ_TERMS,
      },
    },
    vpnRule: {
      value: "Using a VPN to bypass a provider's block is prohibited and may lead to confiscation of winnings (§4.3).",
      source: BITSTARZ_TERMS,
    },
    restrictedCountries: { value: GARETON_RESTRICTED, source: BITSTARZ_TERMS },
    withdrawalLimits: {
      value: "No fixed cap stated; substantial wins may be paid in monthly instalments (§8.7.3)",
      source: BITSTARZ_TERMS,
    },
    verdict:
      "BitStarz lets you sign up and deposit without ID. Like its sister site Cashy, its terms let it ask for ID before paying out, with no amount stated, so treat it as KYC on request. Withdrawals landed in 3 to 5 minutes in our tests.",
    kycInPractice: [
      "Sign-up and deposits need no documents, just an email.",
      "The terms let BitStarz verify you on deposits or on any withdrawal, and if it asks, it won't pay out until you've provided the documents: photo ID, proof of address no older than 90 days, and proof of payment. No threshold amount is given.",
    ],
    pros: [
      "No ID to sign up or deposit",
      "Payouts in 3–5 minutes in our tests",
      "No fixed withdrawal cap in the terms",
      "Up to 5 BTC + 180 free spins welcome package",
    ],
    cons: [
      "Terms allow an ID check on any withdrawal, with no threshold stated",
      "Large wins may be paid in monthly instalments",
      "Terms last updated June 2025",
      "Bonus terms apply; read them before opting in",
    ],
    scores: { kycSignup: 5, kycTriggers: 2, payoutSpeed: 5, termsClarity: 3 },
  },
  {
    // Facts from Duel's Terms of Service (updated 03.11.2026), Responsible Gaming policy and site, read 2026-11-25.
    slug: "duel",
    name: "Duel",
    logo: "/logos/duel.png",
    logoAspect: 2.69,
    affiliateUrl: "https://duel.com/r/scatterdrop",
    lastChecked: "2026-11-25",
    payoutMinutes: { value: 3, label: "under 3 min", note: "Our test withdrawal arrived in under 3 minutes." },
    licence: {
      value: "Anjouan (Comoros), licence ALSI-202411026-FI1 (Immortal Snail LLC, Nevis)",
      source: DUEL_TERMS,
    },
    kyc: {
      level: "on-request",
      summary: "No ID to sign up: a username and password, email optional. Duel can ask for ID before paying out, and its terms set no amount.",
      signup: {
        value: "Username and password; email is optional. Google and Steam login also available. No ID asked.",
        source: DUEL_TERMS,
      },
      withdrawal: {
        value: "Duel reserves the right to request KYC before processing a withdrawal; if you don't provide documents, it isn't liable for lost access to funds (Deposits & Withdrawals).",
        source: DUEL_TERMS,
      },
      triggers: {
        value: [
          "Any withdrawal, at Duel's discretion (Deposits & Withdrawals)",
          "Attempts to get around its betting rules (Betting)",
          "AML checks: funds can be frozen and shared with authorities (AML Compliance)",
        ],
        source: DUEL_TERMS,
      },
    },
    restrictedCountries: {
      value: ["US", "GB", "DE", "FR", "NL", "ES", "AU", "VE", "AE", "SK", "LT", "AM", "+ more"],
      source: DUEL_TERMS,
    },
    coins: { value: ["BTC", "ETH", "LTC", "USDT", "USDC", "SOL", "TRX", "BNB", "XRP", "DOGE"], source: "https://duel.com" },
    responsibleTools: {
      value: ["Self-exclusion for at least 6 months", "7-day cooling-off period", "In-app break: lock chosen games for up to 30 days"],
      source: "https://duel.com/responsible-gaming-policy",
    },
    verdict:
      "Duel is quick to start: a username and password, no email needed, no ID. It takes 20+ coin and network options and runs zero-edge originals plus 50% instant rakeback on slots instead of a welcome bonus. Its terms let it ask for ID before any payout with no amount stated, so treat it as KYC on request. Our test withdrawal arrived in under 3 minutes.",
    kycInPractice: [
      "Sign-up asks for a username and password; email is optional. No documents to start.",
      "The terms reserve the right to request KYC before processing a withdrawal, with no threshold stated. Duel uses Checkin.com for identity and document checks.",
    ],
    pros: [
      "No ID and no email needed to sign up",
      "Withdrawal in under 3 minutes in our test",
      "20+ coins and networks, including BTC, USDT, SOL and LTC",
      "50% instant rakeback on slots, withdrawable straight away",
      "Zero-edge originals instead of a wagering-heavy bonus",
    ],
    cons: [
      "Terms allow an ID check before any withdrawal, with no threshold stated",
      "No welcome bonus",
      "Not available in the US, UK, Spain, Venezuela and other listed countries",
    ],
    scores: { kycSignup: 5, kycTriggers: 2, payoutSpeed: 5, coinChoice: 5, termsClarity: 3 },
  },
  // { slug: "cosmobet", name: "CosmoBet", affiliateUrl: "", lastChecked: null }, // once signed
];

export const getCasino = (slug: string) => casinos.find((c) => c.slug === slug);
