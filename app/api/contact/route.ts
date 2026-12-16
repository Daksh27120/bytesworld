import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, configured: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (2–100 characters)." },
      { status: 400 }
    );
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }
  if (subject.length < 3 || subject.length > 150) {
    return NextResponse.json(
      { ok: false, error: "Please enter a clear subject (3–150 characters)." },
      { status: 400 }
    );
  }
  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      { ok: false, error: "Please enter a message of at least 10 characters." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Email delivery is not configured on this deployment yet. Because this lightweight architecture has no database or default mail server, your message was validated but NOT delivered. Configure CONTACT_WEBHOOK_URL or connect an email provider (such as Resend, SendGrid, or SMTP) in app/api/contact/route.ts to enable live delivery.",
      },
      { status: 503 }
    );
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "bytesworld-contact-form",
        name,
        email,
        subject,
        message,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: "The configured contact delivery endpoint rejected the request.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      message: "Your inquiry has been delivered successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "Unable to reach the configured contact delivery endpoint.",
      },
      { status: 502 }
    );
  }
}
