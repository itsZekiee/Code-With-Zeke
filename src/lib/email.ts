import nodemailer from "nodemailer";
import { Resend } from "resend";
import type { ContactPayload } from "./validation";

export const DEFAULT_OWNER_EMAIL = "habee2004@gmail.com";

export class EmailNotConfiguredError extends Error {
  constructor() {
    super(
      "Email delivery is not configured yet. Set RESEND_API_KEY or GMAIL_APP_PASSWORD in .env.local (or your deployment environment variables)."
    );
    this.name = "EmailNotConfiguredError";
  }
}

export interface EmailDispatchResult {
  delivered: boolean;
  provider: "resend" | "gmail_smtp";
  to: string;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildOwnerEmailContent(payload: ContactPayload) {
  const subject = `[Code With Zeke · ${payload.inquiryType.toUpperCase()}] New inquiry from ${payload.senderName}`;
  const budget = payload.budgetRange || "Not specified";

  const text = [
    "New portfolio inquiry received via Code With Zeke",
    "------------------------------------------------",
    `Name:    ${payload.senderName}`,
    `Email:   ${payload.senderEmail}`,
    `Type:    ${payload.inquiryType}`,
    `Budget:  ${budget}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #FAF9F5; border: 2px solid #141413; border-radius: 12px; padding: 24px; color: #141413;">
      <p style="font-family: monospace; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 8px;">
        Code With Zeke · Portfolio Inquiry
      </p>
      <h2 style="margin: 0 0 16px; font-size: 22px;">
        New ${escapeHtml(payload.inquiryType)} inquiry from ${escapeHtml(payload.senderName)}
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
        <tr><td style="padding: 6px 0; font-weight: 700; width: 90px;">From:</td><td>${escapeHtml(payload.senderName)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 700;">Email:</td><td><a href="mailto:${escapeHtml(payload.senderEmail)}">${escapeHtml(payload.senderEmail)}</a></td></tr>
        <tr><td style="padding: 6px 0; font-weight: 700;">Scope:</td><td>${escapeHtml(payload.inquiryType)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 700;">Budget:</td><td>${escapeHtml(budget)}</td></tr>
      </table>
      <div style="background: #FFFFFF; border: 1px solid rgba(20,20,19,0.2); border-radius: 8px; padding: 16px; white-space: pre-wrap; line-height: 1.6; font-size: 14px;">${escapeHtml(payload.message)}</div>
      <p style="margin: 16px 0 0; font-size: 12px; color: #57534E;">
        Hit Reply to respond directly to ${escapeHtml(payload.senderEmail)}.
      </p>
    </div>
  `;

  return { subject, text, html };
}

function buildAutoReplyContent(payload: ContactPayload) {
  return {
    subject: "Thanks for reaching out — Zeke (Code With Zeke)",
    text: [
      `Hi ${payload.senderName},`,
      "",
      "Thanks for getting in touch via Code With Zeke! I received your inquiry and typically reply within 24–48 business hours.",
      "",
      "— Niel Ezequiel Dungao (Zeke)",
      DEFAULT_OWNER_EMAIL,
    ].join("\n"),
  };
}

export async function sendContactEmails(
  payload: ContactPayload
): Promise<EmailDispatchResult> {
  const toEmail = (process.env.CONTACT_TO_EMAIL ?? DEFAULT_OWNER_EMAIL).trim();
  const ownerContent = buildOwnerEmailContent(payload);
  const autoReply = buildAutoReplyContent(payload);

  // Provider 1: Resend (recommended for production / Vercel / Render)
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const resend = new Resend(resendApiKey);
    const fromEmail = (
      process.env.CONTACT_FROM_EMAIL ??
      "Code With Zeke <onboarding@resend.dev>"
    ).trim();

    const notification = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: payload.senderEmail,
      subject: ownerContent.subject,
      text: ownerContent.text,
      html: ownerContent.html,
    });

    if (notification.error) {
      throw new Error(
        `Resend notification failed: ${notification.error.message}`
      );
    }

    // Only attempt client auto-reply when using a verified custom domain
    // (Resend's onboarding@resend.dev sandbox only permits sending to the account owner's email).
    const isResendSandboxSender = fromEmail
      .toLowerCase()
      .includes("onboarding@resend.dev");
    if (!isResendSandboxSender) {
      try {
        await resend.emails.send({
          from: fromEmail,
          to: payload.senderEmail,
          subject: autoReply.subject,
          text: autoReply.text,
        });
      } catch (autoReplyError) {
        console.warn("[email] Non-fatal Resend auto-reply failed:", autoReplyError);
      }
    }

    return { delivered: true, provider: "resend", to: toEmail };
  }

  // Provider 2: Gmail SMTP via Nodemailer (works immediately with a Google App Password)
  const gmailUser = (process.env.GMAIL_USER ?? DEFAULT_OWNER_EMAIL).trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "").trim();

  if (gmailUser && gmailAppPassword) {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `"Code With Zeke" <${gmailUser}>`,
      to: toEmail,
      replyTo: payload.senderEmail,
      subject: ownerContent.subject,
      text: ownerContent.text,
      html: ownerContent.html,
    });

    // Best-effort auto-reply to sender (never blocks owner notification)
    try {
      await transporter.sendMail({
        from: `"Code With Zeke" <${gmailUser}>`,
        to: payload.senderEmail,
        subject: autoReply.subject,
        text: autoReply.text,
      });
    } catch (autoReplyError) {
      console.warn("[email] Non-fatal Gmail auto-reply failed:", autoReplyError);
    }

    return { delivered: true, provider: "gmail_smtp", to: toEmail };
  }

  // Never silently claim success when no email transport is configured
  throw new EmailNotConfiguredError();
}
