# SeatSonar — Ticket Price Comparison Platform

> Brand: **SeatSonar** · Domain: **seatsonar.com** (whois-available as of 2026-06-14 — register + run a
> quick USPTO/TESS trademark check before launch). Tagline direction: "We listen to every marketplace
> so you hear the best price." Positioning: real-time price tracking + alerts ("sonar") on all-in prices.
> Source-of-truth planning doc. Last updated: 2026-06-14.

---

## 0. One-line pitch

Stop opening 6 tabs. One search shows the cheapest **all-in** ticket price across StubHub, SeatGeek,
TickPick, Vivid Seats, and Ticketmaster Resale for a given event / section / row-tier / quantity — with
a link to buy and price-drop alerts.

**Core principle:** Our data sources and our revenue sources are the same affiliate programs. They are aligned.

---

## 1. Strategy & Key Decisions

- **API-first hybrid aggregator.** Lead with official/affiliate APIs (ToS-clean AND they pay us).
  Scraping is a quarantined, kill-switchable *fallback* added only after demand is validated — NOT the foundation.
- **All-in pricing is the trust moat.** Always display the true checkout price (with fees) where the
  source exposes it; flag "+est. fees" when it does not. Cheapest pre-fee ≠ cheapest at checkout.
- **Referrer, not reseller.** No in-app checkout. We link out via affiliate links. This avoids most
  ticket-resale regulation.
- **Validate on ONE flagship event** (FIFA World Cup 2026 match) before breadth.
- **Solo dev, <$5k budget, launch in 2–4 weeks, TypeScript.**

### Access path per marketplace
| Marketplace | Best path | Notes |
|---|---|---|
| SeatGeek | Affiliate/Partner API (Impact) | Cleanest. Start here. |
| TickPick | Affiliate (Impact/CJ) | No-fee → often cheapest → great "best price" story. |
| Vivid Seats | Affiliate (CJ / Partnerize) | Affiliate links + some feed. |
| StubHub | Partner API (gated) + affiliate | Most defended; scrape only as last resort. |
| Ticketmaster Resale | Official Discovery API | Partial resale coverage. |
| GameTime / others | Affiliate | Add later. |

**Verdict: Hybrid, API-first.**

---

## 2. MVP Scope (30-day validation)

**Build only:**
1. SSR landing/event pages (SEO — long-tail event queries are free acquisition).
2. Section/qty comparison table: best-price + best-value badges, all-in pricing, affiliate click-outs.
3. 2–3 marketplaces wired (SeatGeek API + 1–2 affiliate sources).
4. Price-drop email alerts (email capture → notify loop).
5. Click-out + alert-signup analytics (PostHog free tier).

**Out of scope for v1:** exact-seat dedup, in-app checkout, accounts/login, mobile app, every event,
visual seat maps, generic venue-ingestion engine.

**Success metrics (30 days):**
- ≥ 1,000 searches, ≥ 8–12% affiliate click-through.
- ≥ 200 alert sign-ups.
- ≥ 1 confirmed affiliate-attributed sale.

---

## 3. Architecture (revised — leaner MVP)

```
Next.js (Vercel) ── reads ──► Neon Postgres ◄── writes ── Ingest job (GitHub Action / Vercel Cron)
                                   │                              │
                              alerts table                 SeatGeek API + affiliate feeds
                                   │
                              Resend (email)
```

**MVP improvements over the original design:**
- **No scraper / proxies in v1** — removes biggest cost ($50–150/mo) and biggest legal exposure during validation. Add later.
- **No Redis in v1** — use a Postgres `pending_notifications` table + Next.js ISR caching. Add Redis only when alert volume justifies it.
- **Ingestion = one scheduled job** (GitHub Action cron or a single Vercel Cron route) that upserts Postgres directly. Avoids Vercel function timeout fights.
- **Lead-source adapter is THE architecture.** `fetchListings(eventRef) → RawListing[]` makes API sources and future scrapers interchangeable; everything downstream (normalize → upsert → snapshot → alert) is source-agnostic.
- **`ingest_runs` log table** so a silently-broken source is detected instantly.

**Stack:** Next.js 14 App Router + TS + Tailwind (Vercel) · Neon serverless Postgres · Drizzle ORM ·
Resend (email) · PostHog (analytics). Run-rate ≈ **$0–40/mo** at MVP scale.

**Repo layout = Turborepo monorepo (share logic, not UI — see §11):** all framework-agnostic business
logic (types, marketplace adapters, normalization, all-in pricing, price-history math) lives in
`packages/core`; `apps/web` is the Next.js app that consumes it. A future `apps/mobile` reuses
`packages/core` untouched. This decouples the hard logic from the UI so mobile is cheap later.

---

## 4. Database Schema (target — full app)

Normalize by **(event, venue, canonical_section, row_tier, quantity)**. Key tables:
`venues`, `events`, `venue_sections`, `section_aliases` (marketplace raw label → canonical section),
`marketplaces`, `listings` (current truth, upserted each cycle), `price_snapshots` (append-only time series),
`price_alerts`, `clickouts` (revenue proof), `ingest_runs` (health).
All-in normalization via `listings.fees_included`. (Full DDL kept in repo `/packages/db` once scaffolded.)

Landing-phase only needs a `waitlist(email, source, created_at)` table.

---

## 5. Normalization System

- **Section:** canonical `venue_sections` per venue; `section_aliases` maps each marketplace's raw label.
  Resolution order: exact alias → regex/normalize (strip "Sec/Section", zero-pad) → fuzzy (Levenshtein) w/ confidence → manual-resolve queue. Hand-seed launch venues once.
- **Row:** bucket into tiers (front/mid/back) per section — NOT exact rows. Compare within (section, row_tier, qty).
- **Price:** convert to all-in where fees are known; flag estimate otherwise.

---

## 6. Algorithms

- **Best Value:** `value_score = section_quality_weight / all_in_price_each`, adjusted by row_tier.
  Surfaces both "Cheapest" and "Best Value" badges.
- **Price history:** append-only snapshots → 7/30-day sparkline + typical-range; roll up to daily after 30d.
- **Alerts:** evaluate active alerts each ingest cycle; debounce via `last_notified_at`; email = monetized re-engagement.

---

## 7. Revenue

1. Affiliate commissions (3–10%/sale via Impact/CJ/Partnerize) — primary, day 1.
2. Alert emails → repeat monetized click-outs.
3. Later: featured placement, all-in premium filters, API for bloggers.
FTC: disclose affiliate links (we do — `/affiliate-disclosure`).

---

## 8. Affiliate Application Notes

- **You need a live, credible platform URL** — but NOT a finished product. A real domain with a
  coming-soon/waitlist page + privacy + affiliate-disclosure pages is routinely accepted.
- Apply to SeatGeek, TickPick, Vivid, StubHub, GameTime in one sitting. Approval runs in parallel with dev.
- SeatGeek partner program runs through their Partner Platform / Impact. Describe yourself as:
  "Pre-launch web platform, ticket price comparison, launching for FIFA World Cup 2026, targeting
  high-intent event buyers via SEO." Modest traffic estimates are fine.

---

## 9. Roadmap

- **Wk 0 (now):** Landing page + waitlist + privacy + affiliate-disclosure → deploy → apply to affiliate programs.
- **Wk 1:** Monorepo, Drizzle schema, SeatGeek adapter + normalization for ONE venue, comparison page on real data.
- **Wk 2:** +2nd/3rd marketplaces, all-in normalization, price snapshots + sparkline, click-out tracking, deploy.
- **Wk 3:** Price alerts loop, best-value algorithm, analytics, event SEO pages, polish → **LAUNCH**.
- **Wk 4:** Drive traffic (fan subreddits/X/Discords), measure CTR/alerts/sales, iterate on the one event.
- **Mo 2+:** 2nd event/venue, scraper fallback, visual seat maps, more marketplaces.

---

## 10. Biggest Risks & Mitigations

| Risk | Sev | Mitigation |
|---|---|---|
| Affiliate API denied/gated (esp. StubHub) | High | Lead with SeatGeek/TickPick/Vivid; apply day 1; scraper fallback later. |
| Scraping → C&D / IP block | High | API-first; scraping isolated + kill-switchable; never mirror full inventory. |
| Pre-fee vs all-in erodes trust | High | Normalize to all-in; flag estimates. Also our differentiator. |
| Normalization wrong → bad comparisons | Med | Manual venue seed; confidence + unresolved queue; tiers not exact rows. |
| Low demand | Med | Single high-scarcity event; SEO + fan-community distribution; fail fast. |
| Marketplaces ship own cross-compare | Med | Move fast; price-history moat + trust brand; they're structurally conflicted. |
| Legal/regulatory + FTC disclosure | Med | Referrer not reseller (no checkout); disclose affiliate links; lawyer before scaling. |

---

## 11. Mobile Strategy — Share Logic, Not UI

**Principle:** Don't chase a single "write once, run everywhere" framework. For a SEO-dependent price
comparison product, the part worth reusing across web and mobile is the **business logic**, NOT the UI
(UI should be platform-idiomatic; a website-in-a-webview app feels wrong and risks store rejection).

**Why not a universal framework now:** Organic search is the #1 acquisition channel (long-tail event
queries). Next.js SSR/SSG has the best web SEO. Expo/React-Native-Web and Flutter web both compromise
SEO — the one thing we can't afford to lose pre-launch. So we stay on Next.js for web and decouple
logic for mobile reuse.

**Structure (Turborepo monorepo):**
```
seatsonar/
  packages/
    core/      ← framework-agnostic TS: types, marketplace adapters, section/row
                 normalization, all-in pricing, price-history math, best-value algo
  apps/
    web/       ← Next.js (SEO + MVP, ships NOW)
    mobile/    ← (added later) Expo / React Native — imports packages/core unchanged
```
`packages/core` ≈ 60–70% of the real engineering and is pure TS with no UI. Build the mobile UI once;
never re-derive the hard logic.

**Mobile path (web-first, decided order):**
1. **Now:** Next.js web + PWA (installable, Web Push price-drop alerts — the real mobile prize works
   without going native at all).
2. **Then, fastest to store:** **Capacitor** wraps the web app → iOS + Android in days, reuses ~100%,
   native push. Best when validated and you just want store presence.
3. **If true-native feel is needed:** **Expo / React Native** (also TS) — rebuild UI only, reuse
   `packages/core`. Optionally a `Solito` monorepo to share navigation with Next.js.

**Framework scorecard (for the record):**

| Option | Web + mobile, one codebase | Web SEO | Lang | Use |
|---|---|---|---|---|
| Next.js (+ Capacitor later) | web now, wrap later | Excellent | TS | **Chosen for web** |
| Expo + RN Web (universal) | yes, true native + web | Weaker | TS | Mobile phase option |
| Solito (Next.js + Expo) | yes | Excellent | TS | If sharing nav web↔native |
| Flutter | yes | Poor (canvas) | Dart | Rejected (kills SEO, not TS) |

**Decision:** Stay Next.js for web; put logic in `packages/core` from day one; pick Capacitor or Expo at
mobile time. No universal-UI commitment now — it would slow the 2–4 week launch and optimize for an
unvalidated app.

---

## 12. Current Build Status

- [x] Plan documented (this file).
- [x] Landing page + waitlist + privacy + affiliate-disclosure + terms pages (built; Next.js build green).
- [x] Turborepo monorepo (`packages/core` shared logic + `apps/web`); web consumes `@seatsonar/core`.
- [ ] Affiliate program applications submitted.
- [ ] Domain purchased + deployed to Vercel.
- [ ] `packages/db` Drizzle schema.
- [ ] SeatGeek ingestion adapter.
