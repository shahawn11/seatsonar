import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let email = "";
  try {
    const body = await req.json();
    email = String(body?.email ?? "")
      .trim()
      .toLowerCase();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }

  let persisted = false;

  // Optional: persist to Neon Postgres if DATABASE_URL is configured.
  if (process.env.DATABASE_URL) {
    try {
      const { neon } = await import("@neondatabase/serverless");
      const sql = neon(process.env.DATABASE_URL);
      await sql`
        CREATE TABLE IF NOT EXISTS waitlist (
          id BIGSERIAL PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          source TEXT,
          created_at TIMESTAMPTZ DEFAULT now()
        )`;
      await sql`
        INSERT INTO waitlist (email, source)
        VALUES (${email}, 'landing')
        ON CONFLICT (email) DO NOTHING`;
      persisted = true;
    } catch (err) {
      console.error("[waitlist] db error", err);
    }
  }

  // Optional: notify the owner via Resend if configured.
  if (process.env.RESEND_API_KEY && process.env.WAITLIST_NOTIFY_TO) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.WAITLIST_FROM ?? "SeatSonar <onboarding@resend.dev>",
          to: process.env.WAITLIST_NOTIFY_TO,
          subject: "New SeatSonar waitlist signup",
          text: `New signup: ${email}`,
        }),
      });
      persisted = true;
    } catch (err) {
      console.error("[waitlist] resend error", err);
    }
  }

  // Nothing configured yet (local dev / pre-DB) — log so signups aren't lost silently.
  if (!persisted) {
    console.log(`[waitlist] signup (not persisted — configure DATABASE_URL or Resend): ${email}`);
  }

  return NextResponse.json({ ok: true });
}
