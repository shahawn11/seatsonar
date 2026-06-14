import {
  buildComparison,
  formatPrice,
  type MarketplaceKey,
  type NormalizedListing,
} from "@seatcheck/core";
import WaitlistForm from "./waitlist-form";

const MARKETPLACE_LABELS: Record<MarketplaceKey, string> = {
  seatgeek: "SeatGeek",
  stubhub: "StubHub",
  tickpick: "TickPick",
  vividseats: "Vivid Seats",
  ticketmaster: "Ticketmaster",
  gametime: "GameTime",
};

const MARKETPLACES = [
  "StubHub",
  "SeatGeek",
  "TickPick",
  "Vivid Seats",
  "Ticketmaster Resale",
  "GameTime",
];

const EVENTS = [
  "FIFA World Cup 2026",
  "Summer Olympics",
  "Super Bowl",
  "NBA Finals",
  "Taylor Swift",
];

// Illustrative event meta + listings, run through the real @seatcheck/core logic.
const DEMO = {
  event: "Belgium vs Iran",
  venue: "SoFi Stadium",
  section: "213",
  rowTier: "Row 12 (mid)",
  qty: 2,
};

const DEMO_LISTINGS: NormalizedListing[] = [
  { marketplace: "seatgeek", rawSection: "Sec 213", canonicalSection: "213", rowTier: "mid", quantity: 2, priceEach: 687, feesIncluded: true, deepLink: "#" },
  { marketplace: "tickpick", rawSection: "213", canonicalSection: "213", rowTier: "mid", quantity: 2, priceEach: 699, feesIncluded: true, deepLink: "#" },
  // StubHub reports a pre-fee price; core estimates the all-in total (~$711).
  { marketplace: "stubhub", rawSection: "Section 213", canonicalSection: "213", rowTier: "mid", quantity: 2, priceEach: 560, feesIncluded: false, deepLink: "#" },
  { marketplace: "vividseats", rawSection: "213", canonicalSection: "213", rowTier: "mid", quantity: 2, priceEach: 724, feesIncluded: true, deepLink: "#" },
];

const DEMO_COMPARISON = buildComparison(DEMO_LISTINGS, {
  canonicalSection: "213",
  rowTier: "mid",
  quantity: 2,
});

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="aurora">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12 sm:pt-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-300">
              Launching for the FIFA World Cup 2026
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-white">
              One search.{" "}
              <span className="text-brand-400">Every marketplace.</span> The cheapest seat.
            </h1>
            <p className="mt-5 text-lg text-gray-300 max-w-xl">
              Stop opening six tabs. SeatCheck compares the{" "}
              <strong className="text-white">real all-in price</strong> across StubHub, SeatGeek,
              TickPick, Vivid Seats and more — by section, row, and quantity — so you instantly see
              who&apos;s actually cheapest.
            </p>

            <div id="waitlist" className="mt-8 max-w-md">
              <WaitlistForm />
              <p className="mt-3 text-xs text-gray-500">
                Be first in line for the World Cup. No spam — just a launch invite and price drops.
              </p>
            </div>
          </div>

          {/* DEMO COMPARISON CARD */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur">
            <div className="flex items-center justify-between text-sm text-gray-400">
              <span>{DEMO.venue}</span>
              <span>Qty {DEMO.qty}</span>
            </div>
            <h2 className="mt-1 text-xl font-bold text-white">{DEMO.event}</h2>
            <p className="text-sm text-gray-400">
              Section {DEMO.section} · {DEMO.rowTier}
            </p>

            <ul className="mt-4 space-y-2">
              {DEMO_COMPARISON.offers.map((o) => {
                const best = o.marketplace === DEMO_COMPARISON.bestMarketplace;
                return (
                  <li
                    key={o.marketplace}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 ${
                      best
                        ? "border border-accent-500/50 bg-accent-500/10"
                        : "border border-white/10 bg-black/20"
                    }`}
                  >
                    <span className="flex items-center gap-2 font-medium text-white">
                      {MARKETPLACE_LABELS[o.marketplace]}
                      {best && (
                        <span className="rounded-full bg-accent-500 px-2 py-0.5 text-[10px] font-bold text-black">
                          BEST PRICE
                        </span>
                      )}
                    </span>
                    <span className="font-semibold text-white">{formatPrice(o.allInEach)}</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-center text-xs text-gray-500">
              Prices shown all-in (fees included). Illustrative example.
            </p>
          </div>
        </div>
      </section>

      {/* MARKETPLACES */}
      <section className="border-y border-white/10 bg-black/20">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <p className="text-center text-xs uppercase tracking-widest text-gray-500">
            Comparing prices across
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-gray-300">
            {MARKETPLACES.map((m) => (
              <span key={m} className="text-lg font-semibold">
                {m}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold text-white">How SeatCheck works</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              n: "1",
              t: "Pick your event & seats",
              d: "Choose the event, then the section, row tier and quantity you want.",
            },
            {
              n: "2",
              t: "We compare every marketplace",
              d: "We pull matching listings across StubHub, SeatGeek, TickPick, Vivid Seats and more — normalized to one true all-in price.",
            },
            {
              n: "3",
              t: "Buy the cheapest, or get alerted",
              d: "Click through to the best price, or set a price-drop alert and we'll email you the moment it falls.",
            },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-bold text-white">
                {s.n}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{s.t}</h3>
              <p className="mt-2 text-sm text-gray-400">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EVENTS */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-brand-600/20 to-accent-500/10 p-8 text-center">
          <h2 className="text-2xl font-bold text-white">Built for the events that sell out</h2>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {EVENTS.map((e) => (
              <span
                key={e}
                className="rounded-full border border-white/15 bg-black/20 px-4 py-2 text-sm text-gray-200"
              >
                {e}
              </span>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-xl text-gray-300">
            When demand is highest, prices swing the most across marketplaces. That&apos;s exactly
            when comparing pays off.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-3xl px-6 pb-24 text-center">
        <h2 className="text-3xl font-bold text-white">Get early access</h2>
        <p className="mt-3 text-gray-300">
          Join the waitlist and we&apos;ll invite you the moment we launch — starting with the World
          Cup.
        </p>
        <div className="mx-auto mt-6 max-w-md">
          <WaitlistForm />
        </div>
      </section>
    </>
  );
}
