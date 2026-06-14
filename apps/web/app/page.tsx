import {
  buildComparison,
  formatPrice,
  type MarketplaceKey,
  type NormalizedListing,
} from "@seatsonar/core";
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
  "Ticketmaster",
  "GameTime",
  "Viagogo",
];

const EVENTS = ["FIFA World Cup 2026", "Summer Olympics", "Super Bowl", "NBA Finals", "Concerts"];

// Illustrative event meta + listings, run through the real @seatsonar/core logic.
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
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-14 sm:pt-24 grid lg:grid-cols-2 gap-12 items-center">
          <div className="rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-cyan-200 backdrop-blur">
              <span className="live-dot" aria-hidden="true" />
              Launching for the FIFA World Cup 2026
            </span>
            <h1 className="mt-5 text-5xl sm:text-6xl font-extrabold leading-[1.05] tracking-tighter text-white">
              One search.{" "}
              <span className="text-gradient">Every marketplace.</span> The cheapest seat.
            </h1>
            <p className="mt-5 text-lg text-gray-300/90 max-w-xl">
              Stop opening six tabs. SeatSonar scans every major ticket marketplace and shows the{" "}
              <strong className="text-white">real all-in price</strong> side by side, by section,
              row, and quantity, so you instantly see who is actually cheapest.
            </p>

            <div id="waitlist" className="mt-8 max-w-md">
              <WaitlistForm />
              <p className="mt-3 text-xs text-gray-500">
                Be first in line for the World Cup. No spam, just a launch invite and price drops.
              </p>
            </div>
          </div>

          {/* DEMO COMPARISON CARD with radar motif */}
          <div className="relative flex justify-center">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              <span className="radar absolute inset-0 opacity-70" />
              <span className="radar absolute inset-[24%] opacity-60" />
            </div>

            <div className="rise glass glow-border relative z-10 w-full rounded-2xl p-5">
              <div className="flex items-center justify-between text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <span className="live-dot" aria-hidden="true" />
                  Scanning {DEMO.venue}
                </span>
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
                      className={`flex items-center justify-between rounded-xl px-4 py-3 transition ${
                        best
                          ? "border border-accent-500/50 bg-accent-500/10"
                          : "border border-white/10 bg-black/20 hover:border-white/20"
                      }`}
                    >
                      <span className="flex items-center gap-2 font-medium text-white">
                        {MARKETPLACE_LABELS[o.marketplace]}
                        {best && (
                          <span className="pulse rounded-full bg-accent-500 px-2 py-0.5 text-[10px] font-bold text-black">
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
        </div>
      </section>

      {/* MARKETPLACES */}
      <section className="border-y border-white/10 bg-black/30 backdrop-blur">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <p className="text-center text-xs uppercase tracking-[0.25em] text-gray-500">
            Listening across
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {MARKETPLACES.map((m) => (
              <span
                key={m}
                className="text-lg font-semibold text-gray-300 transition-colors hover:text-cyan-300"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold tracking-tight text-white">
          How SeatSonar works
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              n: "1",
              t: "Pick your event and seats",
              d: "Choose the event, then the section, row tier, and quantity you want.",
            },
            {
              n: "2",
              t: "We scan every marketplace",
              d: "We pull matching listings across StubHub, SeatGeek, TickPick, Vivid Seats and more, normalized to one true all-in price.",
            },
            {
              n: "3",
              t: "Buy the cheapest, or get pinged",
              d: "Click through to the best price, or set a price-drop alert and we will ping you the moment it falls.",
            },
          ].map((s) => (
            <div key={s.n} className="glass card-hover rounded-2xl p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-cyan-400 font-bold text-white shadow-[0_0_18px_-4px_rgba(34,211,238,0.7)]">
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
        <div className="glass glow-border rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white">Built for the events that sell out</h2>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {EVENTS.map((e) => (
              <span
                key={e}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-gray-200 transition-colors hover:border-cyan-300/50 hover:text-cyan-200"
              >
                {e}
              </span>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-xl text-gray-300/90">
            When demand is highest, prices swing the most across marketplaces. That is exactly when
            comparing pays off.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-3xl px-6 pb-24 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white">Get early access</h2>
        <p className="mt-3 text-gray-300/90">
          Join the waitlist and we&apos;ll invite you the moment we launch, starting with the World
          Cup.
        </p>
        <div className="mx-auto mt-6 max-w-md">
          <WaitlistForm />
        </div>
      </section>
    </>
  );
}
