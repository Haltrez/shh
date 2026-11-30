# shh: notes for Claude

Privacy-first guide to no-KYC crypto casinos. Next.js App Router, static pages, deployed on Vercel from `main`.

- Casino facts live only in `data/casinos.ts`. Never invent KYC rules, limits, payout times or bonuses.
- Guides are structured TS in `content/`. New weekly articles go in `content/weekly/` — follow `docs/CONTENT.md` exactly; topics come from `docs/BACKLOG.md`.
- Before every push: `npm run build && npm run check` must pass with 0 errors.
- Content rules (no VPN-bypass, no self-exclusion targeting, no "100% anonymous") are in `docs/CONTENT.md` and enforced partly by `scripts/check-build.mjs`.
- Commit messages end with the attribution lines your session instructions give you.
- Geo: `proxy.ts` sets a `shh_geo` cookie; `components/GeoNotice.tsx` + CSS hide crypto-casino offers and show a notice for US and UK visitors (the casinos don't accept them). `/go/<crypto casino>` sends US to /sweepstakes-casinos, UK to the review. Never label casinos "VPN friendly" or suggest a VPN to reach a casino from a restricted country.
- KYC dataset: `lib/kyc-dataset.ts` feeds /kyc-data and /data/kyc-table.csv. Long-tail pages (one casino × one question) follow `docs/CONTENT.md` → "Long-tail pages".
