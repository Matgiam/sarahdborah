import { NextResponse } from "next/server";

const recentRequests = new Map<string, number[]>();

export async function POST(request: Request) {
  let body: {
    name?: unknown;
    email?: unknown;
    topic?: unknown;
    message?: unknown;
    website?: unknown;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (
    name.length < 2 ||
    name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    message.length < 5 ||
    message.length > 5000 ||
    !["booking", "press", "other"].includes(topic)
  ) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";
  const now = Date.now();
  const timestamps = (recentRequests.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < 10 * 60 * 1000,
  );
  if (timestamps.length >= 5) {
    return NextResponse.json({ error: "rate_limit" }, { status: 429 });
  }
  timestamps.push(now);
  recentRequests.set(ip, timestamps);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return NextResponse.json({ error: "mail_not_configured" }, { status: 503 });
  }

  const subjectLabels = {
    booking: "Invitation / événement",
    press: "Presse / interview",
    other: "Autre",
  };
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Sarah Dborah <contact@sarahdborah.com>",
      to: [to],
      reply_to: email,
      subject: `${subjectLabels[topic as keyof typeof subjectLabels]} — ${name}`,
      text: `${message}\n\n—\n${name}\n${email}`,
    }),
  });

  if (!response.ok) {
    return NextResponse.json({ error: "mail_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
