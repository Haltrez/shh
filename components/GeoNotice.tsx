import Link from "next/link";

/** Countries where none of the casinos we list accept players: show information, not offers. */
export const NO_OFFER_COUNTRIES = ["US", "GB"];

/**
 * Runs in <head> before paint: reads the shh_geo cookie (set by proxy.ts) and marks <html>,
 * so CSS hides casino offer buttons and shows the matching notice. Static pages stay static.
 */
export const GEO_SCRIPT = `try{var m=document.cookie.match(/(?:^|; )shh_geo=([A-Z]{2})/);if(m){var d=document.documentElement;d.setAttribute("data-geo",m[1]);if(${JSON.stringify(NO_OFFER_COUNTRIES)}.indexOf(m[1])>-1)d.classList.add("geo-noffer")}}catch(e){}`;

/** Hidden by default; shown only to visitors from NO_OFFER_COUNTRIES (see globals.css). */
export function GeoNotice({ lang }: { lang: "en" | "es" }) {
  const es = lang === "es";
  return (
    <>
      <div className="geo-notice geo-notice-us" role="note">
        <div className="wrap">
          {es ? (
            <>Los casinos cripto de este sitio no aceptan jugadores de EE. UU., así que no mostramos ofertas allí. En EE. UU., consulta los <Link href="/sweepstakes-casinos">casinos sweepstakes</Link>.</>
          ) : (
            <>The crypto casinos on this site don&apos;t accept US players, so we don&apos;t show their offers in the US. In the US, see <Link href="/sweepstakes-casinos">sweepstakes casinos</Link>.</>
          )}
        </div>
      </div>
      <div className="geo-notice geo-notice-gb" role="note">
        <div className="wrap">
          {es
            ? "Los casinos de este sitio no aceptan jugadores del Reino Unido: aquí solo mostramos información, no ofertas."
            : "The casinos on this site don't accept UK players, so we show information here, not offers."}
        </div>
      </div>
    </>
  );
}
