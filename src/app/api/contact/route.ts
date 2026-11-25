import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // Honeypot field for spam bots
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 10_000;
// NOTE: in-memory limiter. It works per server instance; on serverless hosts use
// a shared store (e.g. Upstash Redis) if stricter limiting is needed.
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function asText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Strip CR/LF so user input can never inject extra email headers. */
function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000; // 1 hour
  const maxRequests = 5;

  // Drop expired entries so the map cannot grow without bound.
  if (rateLimitMap.size > 500) {
    for (const [key, value] of rateLimitMap) {
      if (now > value.resetAt) rateLimitMap.delete(key);
    }
  }

  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (entry.count >= maxRequests) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request too large." }, { status: 413 });
    }

    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request too large." }, { status: 413 });
    }

    const body = JSON.parse(rawBody) as ContactPayload;
    if (typeof body !== "object" || body === null) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    // Honeypot check: agar hidden 'website' field bhari ho to bot samajh kar silently reject karein
    if (asText(body.website).length > 0) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const name = singleLine(asText(body.name));
    const email = singleLine(asText(body.email));
    const subject = singleLine(asText(body.subject));
    const message = asText(body.message);

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter a valid name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 150) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (subject.length < 3 || subject.length > 150) {
      return NextResponse.json(
        { error: "Please enter a subject (3–150 characters)." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { error: "Message must be between 10 and 3000 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const receiverEmail =
      process.env.CONTACT_RECEIVER_EMAIL || "asadwaseem299@gmail.com";

    // Resend keys always start with "re_"; this also catches the .env.example placeholder.
    if (!apiKey || !apiKey.startsWith("re_")) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please reach out directly via email.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);

    let sendError: { name: string } | null = null;
    try {
      const result = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [receiverEmail],
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Subject: ${subject}`,
          "",
          "Message:",
          message,
        ].join("\n"),
      });
      sendError = result.error;
    } catch {
      sendError = { name: "network_error" };
    }

    if (sendError) {
      console.error("[contact] Email delivery failed:", sendError.name);
      return NextResponse.json(
        { error: "Failed to send message. Please try again shortly." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Your message has been sent successfully." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}