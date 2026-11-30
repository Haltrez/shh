import { allCasinos } from "./data";
import { rank, isPublished, coinsOf } from "./score";
import { formatPayout } from "./format";
import { altBrands } from "@/data/alternatives";
import { site } from "./site";

/** One row per casino: the citable KYC dataset behind /kyc-data and /data/kyc-table.csv. */
export type KycRow = {
  slug: string;
  name: string;
  ranked: boolean;
  idAtSignup: string;
  whenIdCanBeRequested: string;
  kycThreshold: string;
  payoutInOurTests: string;
  payoutMinutes: number | null;
  coins: string;
  licence: string;
  acceptsUS: string;
  lastChecked: string;
  source: string;
  page: string;
};

export function kycRows(): KycRow[] {
  const partners: KycRow[] = rank(allCasinos.filter(isPublished)).map((c) => {
    const restricted = c.restrictedCountries?.value ?? [];
    return {
      slug: c.slug,
      name: c.name,
      ranked: true,
      idAtSignup: "No",
      whenIdCanBeRequested: c.kyc?.summary ?? c.reported?.summary ?? "",
      kycThreshold: c.kycThreshold ?? (c.kyc?.level === "on-request" ? "No amount stated" : "Not stated"),
      payoutInOurTests: c.payoutMinutes ? formatPayout(c) : "Not tested yet",
      payoutMinutes: c.payoutMinutes && !c.payoutMinutes.stated ? c.payoutMinutes.value : null,
      coins: (coinsOf(c) ?? []).join(" "),
      licence: c.licence?.value ?? "",
      acceptsUS: restricted.includes("US") ? "No" : "Not stated",
      lastChecked: c.lastChecked ?? c.reported?.asOf ?? "",
      // Rules confirmed by the casino rather than its written terms carry no terms link (it would not show the rule).
      source: c.kyc?.withdrawal.source ?? "",
      page: `${site.url}/reviews/${c.slug}`,
    };
  });
  const others: KycRow[] = altBrands.map((b) => ({
    slug: b.slug,
    name: b.name,
    ranked: false,
    idAtSignup: b.kycToStart,
    whenIdCanBeRequested: b.idBeforeWithdrawal,
    kycThreshold: "No amount stated",
    payoutInOurTests: "Not tested",
    payoutMinutes: null,
    coins: "",
    licence: b.licence?.value ?? "",
    acceptsUS: b.restricted?.value.includes("US") ? "No" : "Not stated",
    lastChecked: b.lastChecked,
    source: b.facts.find((f) => !f.reported)?.source ?? "",
    page: `${site.url}/alternatives/${b.slug}`,
  }));
  return [...partners, ...others];
}

export const KYC_CITATION = `Source: shh crypto casino KYC dataset, ${site.url}/kyc-data. Free to use with a link.`;
