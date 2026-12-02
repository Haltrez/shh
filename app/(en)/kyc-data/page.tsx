import Link from "next/link";
import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { breadcrumbs, faqPage } from "@/lib/schema";
import { kycRows, KYC_CITATION } from "@/lib/kyc-dataset";
import { site } from "@/lib/site";
import { KycDataTable } from "@/components/KycDataTable";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";

export const revalidate = 3600;
const year = new Date().getFullYear();

export const metadata: Metadata = seo({
  title: `Crypto Casino KYC Data ${year}: Free Table and CSV`,
  description:
    "When 10 crypto casinos ask for ID, the stated trigger amounts, tested payout times, coins and licences, each sourced to the casino's terms. Free CSV.",
  path: "/kyc-data",
});

const FAQ = [
  { q: "Can I use this data?", a: "Yes, free, with a link to this page. Download the CSV below; its first line is the citation." },
  { q: "Where does the data come from?", a: "Each casino's own terms, KYC policy or help centre, linked in the table. Payout times are from our own test withdrawals; casinos we haven't tested say so." },
  { q: "How often is it updated?", a: "Casinos are re-checked against their terms regularly, and the date of the last check is in each row. Changes are logged on the KYC tracker." },
  { q: "Which casinos state a KYC trigger amount?", a: "Three of the casinos we rank give an amount: 7Bit Casino (0.03 BTC in total payments), Mirax Casino (€2,000 in cumulative payments) and KoalaBet ($5,000 in deposits or withdrawals, confirmed by KoalaBet). The rest can ask for ID at their discretion." },
];

export default function KycData() {
  const rows = kycRows();
  const latest = rows.map((r) => r.lastChecked).filter(Boolean).sort().at(-1);
  const dataset = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Crypto casino KYC dataset",
    description: "When crypto casinos ask for ID, stated KYC trigger amounts, tested payout times, accepted coins and licences, sourced to each casino's own terms.",
    url: `${site.url}/kyc-data`,
    creator: { "@type": "Organization", name: site.name, url: site.url },
    license: `${site.url}/kyc-data`,
    isAccessibleForFree: true,
    dateModified: latest,
    distribution: [
      { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${site.url}/data/kyc-table.csv` },
      { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${site.url}/data/casinos.json` },
    ],
  };
  return (
    <>
      <div className="wrap page-head">
        <div className="crumbs"><Link href="/">Home</Link> / KYC data</div>
        <h1>Crypto casino KYC data</h1>
        <p className="lead dim prose" style={{ fontSize: "1.1rem" }}>
          When each crypto casino can ask for your ID, whether it states an amount that triggers verification, how
          fast it paid us, and what licence it holds. Every row links to the casino&apos;s own terms.
        </p>
        <p className="meta-strip"><span>{rows.length} casinos</span>{latest ? <span>last checked {latest}</span> : null}</p>
      </div>
      <div className="wrap" style={{ paddingBottom: 56 }}>
        <h2 style={{ marginTop: 0 }}>The table</h2>
        <div className="table-wrap" style={{ marginBottom: 16 }}>
          <KycDataTable rows={rows} />
        </div>
        <p className="faint" style={{ fontSize: 14 }}>
          &ldquo;Accepts US: No&rdquo; means the US is on the casino&apos;s own restricted-country list. Any casino can ask
          for ID in specific cases even where no amount is stated.
        </p>

        <div className="prose" style={{ marginTop: 32 }}>
          <h2>Download and cite</h2>
          <ul>
            <li><a href="/data/kyc-table.csv">CSV (spreadsheet)</a></li>
            <li><a href="/data/casinos.json">JSON (full casino facts with sources)</a></li>
          </ul>
          <p className="mono" style={{ fontSize: 14 }}>{KYC_CITATION}</p>
          <p>
            Changes over time are logged with dates on the <Link href="/kyc-tracker">KYC tracker</Link>. How we score
            casinos: <Link href="/how-we-rate">how we rate</Link>.
          </p>
          <h2>Questions</h2>
          <Faq items={FAQ} />
        </div>
      </div>
      <JsonLd data={[dataset, breadcrumbs([["Home", "/"], ["KYC data", "/kyc-data"]]), faqPage(FAQ)]} />
    </>
  );
}
