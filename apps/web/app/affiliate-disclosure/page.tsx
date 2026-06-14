import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: "How SeatCheck earns money and our affiliate relationships.",
};

export default function AffiliateDisclosure() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 prose-invert">
      <h1 className="text-3xl font-bold text-white">Affiliate Disclosure</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: June 14, 2026</p>

      <div className="mt-8 space-y-4 text-gray-300 leading-relaxed">
        <p>
          SeatCheck is a ticket price comparison service. We are <strong>not</strong> a ticket seller,
          marketplace, or reseller. We do not sell tickets and we do not process ticket payments.
        </p>
        <p>
          SeatCheck participates in affiliate programs operated by ticket marketplaces and affiliate
          networks (including, where applicable, StubHub, SeatGeek, TickPick, Vivid Seats,
          Ticketmaster, GameTime, and networks such as Impact, CJ Affiliate, and Partnerize). When you
          click a link on SeatCheck and complete a purchase on one of these marketplaces, we may earn a
          commission at <strong>no additional cost to you</strong>.
        </p>
        <p>
          These commissions help us operate SeatCheck and keep it free to use. Earning a commission
          never changes the prices you see — we always show the prices reported by each marketplace and
          highlight the cheapest all-in option, regardless of which marketplace pays us more.
        </p>
        <p>
          All trademarks, marketplace names, and logos are the property of their respective owners.
          SeatCheck is an independent service and is not endorsed by or affiliated with any of the
          marketplaces we compare.
        </p>
        <p>
          This disclosure is provided in accordance with the U.S. Federal Trade Commission&apos;s
          guidelines on endorsements and affiliate relationships (16 CFR Part 255).
        </p>
        <p>
          Questions? Contact us at <span className="text-brand-400">hello@seatcheck.example</span>.
        </p>
      </div>
    </article>
  );
}
