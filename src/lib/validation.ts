import { z } from "zod";

export const contactPayloadSchema = z.object({
  senderName: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  senderEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160),
  inquiryType: z.enum(["job", "freelance", "collab", "other"]),
  budgetRange: z.string().trim().max(60).optional(),
  message: z
    .string()
    .trim()
    .min(15, "Please share at least 15 characters about your project or role.")
    .max(2500, "Message must be 2,500 characters or fewer."),
  website: z.string().max(200).optional(), // Honeypot field
  turnstileToken: z.string().max(2048).optional(),
});

export type ContactPayload = z.infer<typeof contactPayloadSchema>;

export const playgroundRunSchema = z.object({
  scenario: z.enum(["edge_cache_hit", "postgres_read", "rate_limit_probe"]),
});

export type PlaygroundRunPayload = z.infer<typeof playgroundRunSchema>;

export const projectFilterSchema = z.enum(["all", "fullstack", "ui"]);
