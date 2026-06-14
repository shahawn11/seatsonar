import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How SeatCheck collects, uses, and protects your information.",
};

export default function Privacy() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: June 14, 2026</p>

      <div className="mt-8 space-y-6 text-gray-300 leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-white">Information we collect</h2>
          <p className="mt-2">
            If you join our waitlist or set a price alert, we collect the <strong>email address</strong>{" "}
            you provide. We also collect basic, anonymized usage analytics (pages viewed, links
            clicked) to understand how SeatCheck is used and improve it.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">How we use it</h2>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>To notify you when we launch and to send price-drop alerts you request.</li>
            <li>To measure aggregate usage and improve the product.</li>
            <li>To understand which marketplace links are useful (anonymized click data).</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">What we don&apos;t do</h2>
          <p className="mt-2">
            We do not sell your personal information. We do not store payment card details — purchases
            are completed on the marketplace you click through to, under their own policies. We never
            read the contents of your email account.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Affiliate links & cookies</h2>
          <p className="mt-2">
            SeatCheck uses affiliate links. When you click through to a marketplace, that marketplace
            and its affiliate network may set cookies to attribute a resulting purchase. See our{" "}
            <a href="/affiliate-disclosure" className="text-brand-400">
              Affiliate Disclosure
            </a>{" "}
            for details.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Your choices</h2>
          <p className="mt-2">
            You can unsubscribe from any email using the link in that email, or contact us to request
            deletion of your data at any time.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Contact</h2>
          <p className="mt-2">
            Email <span className="text-brand-400">privacy@seatcheck.example</span> with any privacy
            questions or requests.
          </p>
        </section>
      </div>
    </article>
  );
}
