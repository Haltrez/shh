import { NextResponse, type NextRequest } from "next/server";

/**
 * Geo cookie for offer targeting. Pages stay static: this only sets `shh_geo` (country code from
 * Vercel's edge header) so a tiny head script can hide casino offers where the casinos don't accept
 * players (US, UK). It never blocks or redirects a page.
 */
export function proxy(req: NextRequest) {
  const res = NextResponse.next();
  const country = (req.headers.get("x-vercel-ip-country") ?? "").toUpperCase();
  if (country && req.cookies.get("shh_geo")?.value !== country) {
    res.cookies.set("shh_geo", country, { path: "/", maxAge: 60 * 60 * 24, sameSite: "lax", secure: req.nextUrl.protocol === "https:" });
  }
  return res;
}

export const config = {
  // Pages only: skip assets, images, data files, outbound redirects and metadata routes.
  matcher: ["/((?!_next/|og/|go/|data/|logos/|brand/|\\.well-known/|favicon|icon|opengraph-image|robots\\.txt|sitemap|llms\\.txt|indexnow\\.txt|[a-f0-9]{32}\\.txt).*)"],
};
