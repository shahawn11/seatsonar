import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const SITE = "SeatSonar";
const DESCRIPTION =
  "Compare ticket prices across StubHub, SeatGeek, TickPick, Vivid Seats and more — all-in prices, by section and row. One search instead of six tabs.";

export const metadata: Metadata = {
  title: {
    default: `${SITE} — Compare ticket prices across every marketplace`,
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
    title: `${SITE} — One search. Every marketplace. The cheapest seat.`,
    description: DESCRIPTION,
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <header className="w-full border-b border-white/10">
            <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2 font-bold text-lg">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
                  S
                </span>
                <span>
                  Seat<span className="text-brand-400">Check</span>
                </span>
              </Link>
              <nav className="text-sm text-gray-400 flex gap-6">
                <a href="#how">How it works</a>
                <a href="#waitlist" className="text-white hover:text-brand-400">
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
                <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
              </nav>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
