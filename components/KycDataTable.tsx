"use client";
import { useMemo, useState } from "react";
import { ArrowDownUp } from "lucide-react";
import type { KycRow } from "@/lib/kyc-dataset";

type Key = "name" | "kycThreshold" | "payoutMinutes" | "lastChecked";

/** Sortable view of the KYC dataset. Rows arrive server-rendered, so the table works without JS. */
export function KycDataTable({ rows }: { rows: KycRow[] }) {
  const [key, setKey] = useState<Key | null>(null);
  const sorted = useMemo(() => {
    if (!key) return rows;
    return [...rows].sort((a, b) => {
      if (key === "payoutMinutes") {
        if (a.payoutMinutes === null) return 1;
        if (b.payoutMinutes === null) return -1;
        return a.payoutMinutes - b.payoutMinutes;
      }
      if (key === "lastChecked") return b.lastChecked.localeCompare(a.lastChecked);
      if (key === "kycThreshold") {
        const rankOf = (r: KycRow) => (/no amount|not stated/i.test(r.kycThreshold) ? 1 : 0);
        return rankOf(a) - rankOf(b) || a.name.localeCompare(b.name);
      }
      return a.name.localeCompare(b.name);
    });
  }, [rows, key]);

  const th = (k: Key, label: string) => (
    <th aria-sort={key === k ? "ascending" : "none"}>
      <button type="button" onClick={() => setKey(k)}>
        {label} <ArrowDownUp size={12} aria-hidden />
      </button>
    </th>
  );

  return (
    <table className="data-table tracker cmp">
      <thead>
        <tr>
          {th("name", "Casino")}
          <th>ID at sign-up</th>
          <th>When ID can be requested</th>
          {th("kycThreshold", "KYC trigger amount")}
          {th("payoutMinutes", "Payout (our tests)")}
          <th>Coins</th>
          <th>Licence</th>
          <th>Accepts US</th>
          {th("lastChecked", "Checked")}
        </tr>
      </thead>
      <tbody>
        {sorted.map((r) => (
          <tr key={r.slug}>
            <td>
              <a href={r.page.replace(/^https?:\/\/[^/]+/, "")}>{r.name}</a>
              {!r.ranked ? <div className="faint" style={{ fontSize: 12 }}>not ranked</div> : null}
            </td>
            <td>{r.idAtSignup}</td>
            <td>
              {r.whenIdCanBeRequested}{" "}
              {r.source ? <a href={r.source} rel="nofollow noopener" target="_blank" className="faint" style={{ fontSize: 12 }}>source</a> : null}
            </td>
            <td>{r.kycThreshold}</td>
            <td className="mono">{r.payoutInOurTests}</td>
            <td className="mono" style={{ fontSize: 12 }}>{r.coins || "–"}</td>
            <td style={{ fontSize: 13 }}>{r.licence || "–"}</td>
            <td>{r.acceptsUS}</td>
            <td className="mono" style={{ whiteSpace: "nowrap" }}>{r.lastChecked}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
