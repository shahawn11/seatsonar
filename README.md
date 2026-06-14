# SeatSonar — Landing Page

Pre-launch landing page + waitlist for SeatSonar, a ticket price comparison platform.
This is the Week-0 deliverable: a credible public site that unblocks affiliate-program applications.

See `SEATSONAR_PLAN.md` for the full product/architecture plan.

## Stack
Next.js 14 (App Router) · TypeScript · Tailwind CSS · optional Neon Postgres + Resend for the waitlist.

## Local development
```bash
npm install
npm run dev
# open http://localhost:3000
```

The waitlist works immediately — without any env vars it logs signups to the server console.
To persist signups, copy `.env.example` to `.env.local` and set `DATABASE_URL` (Neon) and/or
`RESEND_API_KEY` + `WAITLIST_NOTIFY_TO`.

## Build
```bash
npm run build
npm start
```

## Pages
- `/` — landing + waitlist (hero, live comparison example, how-it-works, events, CTA)
- `/affiliate-disclosure` — required for affiliate approval + FTC compliance
- `/privacy` — privacy policy (reviewers look for this)
- `/terms` — terms of service
- `POST /api/waitlist` — `{ "email": "you@x.com" }` → stores signup

## Deploy (Vercel — recommended)
1. Push this folder to a GitHub repo.
2. Import the repo at https://vercel.com → it auto-detects Next.js.
3. Add env vars (`DATABASE_URL`, `RESEND_API_KEY`, `WAITLIST_NOTIFY_TO`) in Project Settings.
4. Point your custom domain at the deployment.
5. Use the live URL as your "platform" when applying to SeatGeek / TickPick / Vivid / StubHub affiliate programs.

## Notes
- "SeatSonar" is a provisional name — confirm domain + trademark availability before printing it everywhere.
- Replace `*.example` contact emails with your real address before launch.
