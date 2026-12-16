import { NextRequest, NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * Waitlist for The Bippi Brief while no beehiiv form URL is configured.
 * This stores a consented email. It is not a newsletter subscription.
 * Never sends to GoHighLevel.
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.email !== "string") {
    return NextResponse.json({ error: "email is required" }, { status: 400 });
  }

  const email = body.email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ error: "Consent is required to save your email." }, { status: 400 });
  }

  const record = {
    event: "bippi_brief_waitlist",
    status: "waitlist_not_subscribed",
    email,
    consent: true,
    consent_at: new Date().toISOString(),
    source: typeof body.source === "string" ? body.source.slice(0, 200) : "The Bippi Brief signup",
    page: typeof body.page === "string" ? body.page.slice(0, 300) : "",
  };

  const file =
    process.env.BRIEF_SIGNUPS_FILE ||
    path.join(process.env.TMPDIR || "/tmp", "bippi-brief-waitlist.jsonl");
  try {
    await mkdir(path.dirname(file), { recursive: true });
    await appendFile(file, `${JSON.stringify(record)}\n`, "utf8");
  } catch (error) {
    console.error("bippi_brief_waitlist_write_failed", error);
    return NextResponse.json({ error: "Could not save your email." }, { status: 500 });
  }

  const crmUrl = process.env.CRM_API_URL;
  const crmKey = process.env.CRM_API_KEY;
  if (crmUrl && crmKey) {
    try {
      const first_name = email.split("@")[0] || "Subscriber";
      await fetch(`${crmUrl.replace(/\/$/, "")}/api/leads/intake`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": crmKey },
        body: JSON.stringify({
          first_name,
          email,
          source: "The Bippi Brief waitlist (not subscribed yet)",
          notes: [
            "WAITLIST ONLY — not a newsletter subscription.",
            `Consent: yes (${record.consent_at})`,
            record.source ? `Source: ${record.source}` : "",
            record.page ? `Page: ${record.page}` : "",
          ]
            .filter(Boolean)
            .join("\n"),
          custom_fields: {
            form: "bippi-brief-waitlist",
            subscribed: false,
            consent: true,
            consent_at: record.consent_at,
            page: record.page,
          },
        }),
      });
    } catch (error) {
      console.error("bippi_brief_waitlist_crm_failed", error);
    }
  }

  console.info(
    JSON.stringify({
      event: "bippi_brief_waitlist",
      status: "waitlist_not_subscribed",
      email,
      consent: true,
    }),
  );

  return NextResponse.json({ ok: true, status: "waitlist" }, { status: 201 });
}
