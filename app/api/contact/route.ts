import { NextResponse } from "next/server";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  organisation?: unknown;
  service?: unknown;
  budget?: unknown;
  timeline?: unknown;
  brief?: unknown;
  website?: unknown;
};

function readString(value: unknown, max = 500) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  // Honeypot: real visitors never fill this field.
  if (readString(payload.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = readString(payload.name, 120);
  const email = readString(payload.email, 200);
  const organisation = readString(payload.organisation, 160);
  const service = readString(payload.service, 120);
  const budget = readString(payload.budget, 120);
  const timeline = readString(payload.timeline, 120);
  const brief = readString(payload.brief, 5000);

  if (!name || !email || !brief) {
    return NextResponse.json(
      { ok: false, error: "Name, email and a project brief are required." },
      { status: 422 },
    );
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 422 },
    );
  }

  const submission = {
    name,
    email,
    organisation,
    service,
    budget,
    timeline,
    brief,
    submittedAt: new Date().toISOString(),
  };

  const webhook = process.env.CONTACT_WEBHOOK_URL;

  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });

      if (!response.ok) {
        throw new Error(`Webhook responded with ${response.status}`);
      }
    } catch (error) {
      console.error("[contact] Webhook delivery failed", error);
      return NextResponse.json(
        { ok: false, error: "The brief could not be delivered." },
        { status: 502 },
      );
    }
  } else {
    // No delivery service is configured yet. The brief is logged in the
    // server console so the flow can be tested end to end in development.
    console.info(
      `[contact] New brief from ${name} <${email}> — ${service || "service not specified"}`,
    );
  }

  return NextResponse.json({ ok: true });
}
