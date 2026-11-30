import { kycRows, KYC_CITATION } from "@/lib/kyc-dataset";

export const revalidate = 3600;

const COLS = [
  ["name", "casino"], ["idAtSignup", "id_at_signup"], ["whenIdCanBeRequested", "when_id_can_be_requested"],
  ["kycThreshold", "kyc_trigger_amount"], ["payoutInOurTests", "payout_in_our_tests"], ["coins", "coins"],
  ["licence", "licence"], ["acceptsUS", "accepts_us_players"], ["lastChecked", "last_checked"],
  ["source", "source"], ["page", "shh_page"],
] as const;

const esc = (v: unknown) => {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** Free CSV of the KYC dataset. The first line is the citation. */
export function GET() {
  const rows = kycRows();
  const lines = [`# ${KYC_CITATION}`, COLS.map(([, h]) => h).join(","), ...rows.map((r) => COLS.map(([k]) => esc(r[k])).join(","))];
  return new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'inline; filename="shh-crypto-casino-kyc.csv"',
      "Access-Control-Allow-Origin": "*",
    },
  });
}
