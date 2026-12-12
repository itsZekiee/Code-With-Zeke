import { NextResponse, type NextRequest } from "next/server";
import { getDb } from "@/db";
import { contactInquiries } from "@/db/schema";
import { SITE_PROFILE } from "@/lib/fallback-data";
import { contactPayloadSchema } from "@/lib/validation";
import {
  checkRateLimit,
  extractClientIp,
  hashClientSubnet,
} from "@/lib/rate-limit";
import { EmailNotConfiguredError, sendContactEmails } from "@/lib/email";
import { reportServerError } from "@/lib/observability";

async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Optional in local dev; enforced whenever secret is configured
  if (!token) return false;

  const form = new URLSearchParams();
  form.append("secret", secret);
  form.append("response", token);
  form.append("remoteip", ip);

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: form,
    }
  );

  if (!response.ok) return false;
  const data = (await response.json()) as { success?: boolean };
  return Boolean(data.success);
}

export async function POST(request: NextRequest) {
  const clientIp = extractClientIp(request);
  const ipHash = hashClientSubnet(clientIp);

  // Sliding-window rate limit: 5 submissions per 15 minutes per hashed subnet
  const rate = checkRateLimit(`contact:${ipHash}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many requests. Please wait ${rate.retryAfterSeconds}s or email ${SITE_PROFILE.email} directly.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactPayloadSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Invalid inquiry fields.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const payload = parsed.data;

  // Honeypot trap: bots filling hidden "website" field receive a benign 202 without persisting/emailing
  if (payload.website && payload.website.trim().length > 0) {
    return NextResponse.json(
      { message: "Thanks! Your inquiry has been received." },
      { status: 202 }
    );
  }

  // Optional Turnstile verification
  const humanVerified = await verifyTurnstile(payload.turnstileToken, clientIp);
  if (!humanVerified) {
    return NextResponse.json(
      { error: "Verification check failed. Please retry or email directly." },
      { status: 400 }
    );
  }

  try {
    const db = getDb();
    if (db) {
      await db.insert(contactInquiries).values({
        senderName: payload.senderName,
        senderEmail: payload.senderEmail,
        inquiryType: payload.inquiryType,
        budgetRange: payload.budgetRange ?? null,
        message: payload.message,
        status: "new",
        ipHash,
      });
    }

    await sendContactEmails(payload);

    return NextResponse.json(
      {
        ok: true,
        message: `Message sent to ${SITE_PROFILE.email}! ${SITE_PROFILE.responseExpectation}`,
      },
      { status: 201 }
    );
  } catch (error) {
    reportServerError("api:contact", error);

    const isUnconfigured = error instanceof EmailNotConfiguredError;
    return NextResponse.json(
      {
        error: isUnconfigured
          ? "Live email delivery isn't connected on this server yet (missing GMAIL_APP_PASSWORD or RESEND_API_KEY). Click below to send your pre-filled message directly via email."
          : "Our email provider is temporarily unavailable. Click below to send your pre-filled message directly via email.",
        fallbackEmail: SITE_PROFILE.email,
      },
      { status: 503 }
    );
  }
}
