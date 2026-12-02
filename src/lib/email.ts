import { Resend } from "resend";
import type { ContactPayload } from "./validation";

export interface EmailDispatchResult {
  delivered: boolean;
  mode: "resend" | "local_noop";
}

export async function sendContactEmails(
  payload: ContactPayload
): Promise<EmailDispatchResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { delivered: true, mode: "local_noop" };
  }

  const resend = new Resend(apiKey);
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ?? "Code With Zeke <onboarding@resend.dev>";
  const toEmail = process.env.CONTACT_TO_EMAIL ?? "habee2004@gmail.com";

  const notification = await resend.emails.send({
    from: fromEmail,
    to: toEmail,
    replyTo: payload.senderEmail,
    subject: `[Portfolio V3 · ${payload.inquiryType.toUpperCase()}] Inquiry from ${payload.senderName}`,
    text: [
      `Name: ${payload.senderName}`,
      `Email: ${payload.senderEmail}`,
      `Type: ${payload.inquiryType}`,
      `Budget: ${payload.budgetRange ?? "Not specified"}`,
      "",
      payload.message,
    ].join("\n"),
  });

  if (notification.error) {
    throw new Error(`Resend notification failed: ${notification.error.message}`);
  }

  // Best-effort auto-reply to sender
  await resend.emails.send({
    from: fromEmail,
    to: payload.senderEmail,
    subject: "Thanks for reaching out — Zeke (Niel Ezequiel Dungao)",
    text: [
      `Hi ${payload.senderName},`,
      "",
      "Thanks for getting in touch via my portfolio! I received your note and typically reply within 24–48 business hours.",
      "",
      "— Zeke (Niel Ezequiel Dungao)",
    ].join("\n"),
  });

  return { delivered: true, mode: "resend" };
}
