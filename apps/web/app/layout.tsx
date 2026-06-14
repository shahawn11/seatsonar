import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const SITE = "SeatSonar";
const DESCRIPTION =
  "Compare ticket prices across StubHub, SeatGeek, TickPick, Vivid Seats and more: all-in prices, by section and row. One search instead of six tabs.";

export const metadata: Metadata = {
  title: {
    default: `${SITE}: Compare ticket prices across every marketplace`,
    template: `%s · ${SITE}`,
  },
  description: DESCRIPTION,
  keywords: [
    "ticket price comparison",
    "cheapest tickets",
    "StubHub vs SeatGeek",
    "World Cup 2026 tickets",
    "all-in ticket prices",
    "resale tickets compare",
  ],
  openGraph: {
    title: `${SITE}: One search. Every marketplace. The cheapest seat.`,
    description: DESCRIPTION,
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Impact affiliate network site-ownership verification.
            Must use the `value` attribute (not `content`), which TS's meta type
            rejects, so the attributes are spread to emit the exact tag Impact wants. */}
        <meta {...{ name: "impact-site-verification", value: "99cae2b3-c059-43d0-853e-8a783c8588e4" }} />
      </head>
      <body>
        {/* Animated background layers */}
        <div className="bg-aurora" aria-hidden="true" />
        <div className="bg-grid" aria-hidden="true" />

        <div className="min-h-screen flex flex-col">
          <header className="sticky top-0 z-20 border-b border-white/10 bg-[#06080f]/70 backdrop-blur">
            <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2 font-bold text-lg">
                <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-600 to-cyan-400 text-white shadow-[0_0_18px_-2px_rgba(34,211,238,0.7)]">
                  <span className="live-dot" aria-hidden="true" />
                </span>
                <span>
                  Seat<span className="text-gradient">Sonar</span>
                </span>
              </Link>
              <nav className="text-sm text-gray-400 flex gap-6">
                <a href="#how" className="hover:text-white transition-colors">
                  How it works
                </a>
                <a href="#waitlist" className="text-white hover:text-cyan-300 transition-colors">
                  Get early access
                </a>
              </nav>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-white/10">
            <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-gray-500 flex flex-col sm:flex-row gap-4 justify-between">
              <p>© {new Date().getFullYear()} SeatSonar. Not affiliated with any ticket marketplace.</p>
              <nav className="flex gap-6">
                <Link href="/affiliate-disclosure" className="hover:text-gray-300 transition-colors">
                  Affiliate Disclosure
                </Link>
                <Link href="/privacy" className="hover:text-gray-300 transition-colors">
                  Privacy
                </Link>
                <Link href="/terms" className="hover:text-gray-300 transition-colors">
                  Terms
                </Link>
              </nav>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
