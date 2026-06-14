import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms governing your use of SeatCheck.",
};

export default function Terms() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-white">Terms of Service</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: June 14, 2026</p>

      <div className="mt-8 space-y-6 text-gray-300 leading-relaxed">
        <p>
          SeatCheck is a free price comparison tool. By using SeatCheck you agree to these terms. If you
          do not agree, please do not use the service.
        </p>

        <section>
          <h2 className="text-xl font-semibold text-white">Comparison information only</h2>
          <p className="mt-2">
            SeatCheck displays ticket listing information aggregated from third-party marketplaces. We
            are not the seller. All purchases are completed on the third-party marketplace and are
            subject to that marketplace&apos;s terms, fees, and policies. We do not guarantee the
            availability, accuracy, or final price of any listing — prices and inventory change
            constantly.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">No warranty</h2>
          <p className="mt-2">
            SeatCheck is provided &quot;as is&quot; without warranties of any kind. We are not liable
            for any loss arising from purchases made on third-party marketplaces or from reliance on
            information shown here.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Trademarks</h2>
          <p className="mt-2">
            Marketplace names and logos are the property of their respective owners. SeatCheck is
            independent and not affiliated with or endorsed by any marketplace.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Changes</h2>
          <p className="mt-2">
            We may update these terms as the product evolves. Continued use after changes constitutes
            acceptance.
          </p>
        </section>
      </div>
    </article>
  );
}
