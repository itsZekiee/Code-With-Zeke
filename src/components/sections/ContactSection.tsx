"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Check, Copy, Send } from "lucide-react";
import { PolaroidFrame } from "@/components/ui/PolaroidFrame";
import { SelectionBox } from "@/components/ui/SelectionBox";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { InteractiveDisplayText } from "@/components/ui/InteractiveText";
import { SITE_PROFILE } from "@/lib/fallback-data";
import { trackEvent } from "@/lib/observability";

type InquiryType = "job" | "freelance" | "collab" | "other";

const INQUIRY_TYPES: Array<{ id: InquiryType; label: string }> = [
  { id: "job", label: "Full-Time Role" },
  { id: "freelance", label: "Freelance" },
  { id: "collab", label: "Collaboration" },
  { id: "other", label: "Other" },
];

const BUDGET_RANGES = [
  "Not applicable / Salaried",
  "$5k – $15k",
  "$15k – $35k",
  "$35k+",
];

export function ContactSection() {
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [inquiryType, setInquiryType] = useState<InquiryType>("freelance");
  const [budgetRange, setBudgetRange] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "service_unavailable"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  async function copyDirectEmail() {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback handled via mailto link
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName,
          senderEmail,
          inquiryType,
          budgetRange: budgetRange || undefined,
          message,
          website,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
        fallbackEmail?: string;
      };

      if (res.status === 503) {
        setStatus("service_unavailable");
        setFeedback(
          data.error ??
            "Our inbox service is temporarily unavailable. Please email directly below."
        );
        return;
      }

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error ?? "Please check your entries and try submitting again."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ??
          "Message received! I'll follow up within 24–48 business hours."
      );
      trackEvent("contact_submitted", { inquiryType });
      setSenderName("");
      setSenderEmail("");
      setBudgetRange("");
      setMessage("");
    } catch {
      setStatus("service_unavailable");
      setFeedback(
        "Could not reach the server. Please copy my email below to reach out directly."
      );
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="paper-ruled px-3 py-16 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Polaroid */}
          <Reveal x={-18} className="hidden justify-center lg:col-span-3 lg:flex">
            <motion.div
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
            >
              <PolaroidFrame
                src="/images/polaroid-studio.svg"
                alt="Notebook and tactile stationery flatlay"
                caption="always sketching"
                rotate="-rotate-6"
                className="w-48"
              />
            </motion.div>
          </Reveal>

          {/* Center Contact Sticky Form */}
          <Reveal y={24} className="lg:col-span-6">
            <div className="text-center">
              <SelectionBox label="CODEWITHZEKE.DEV · POST /api/contact">
                <h2
                  id="contact-heading"
                  className="font-display text-5xl tracking-wide text-[var(--ink-primary)]"
                >
                  <InteractiveDisplayText text="CONTACT" />
                </h2>
              </SelectionBox>
              <p className="mt-4 font-mono text-xs text-[var(--ink-muted)]">
                {SITE_PROFILE.responseExpectation}
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-7 rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--pastel-yellow)] p-6 shadow-[var(--shadow-tactile)]"
            >
              {/* Honeypot anti-bot field (hidden from real users) */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {/* Scope / Inquiry Type Selector */}
              <fieldset>
                <legend className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]">
                  Inquiry Type
                </legend>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {INQUIRY_TYPES.map((type) => {
                    const selected = inquiryType === type.id;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setInquiryType(type.id)}
                        className={`relative rounded-lg border-2 px-2.5 py-2 font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                          selected
                            ? "border-[var(--border-strong)] text-[var(--bg-paper)]"
                            : "border-[var(--border-strong)]/40 bg-white/85 text-[var(--ink-primary)] hover:bg-white"
                        }`}
                      >
                        {selected ? (
                          <motion.span
                            layoutId="contact-scope-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-[6px] bg-[var(--ink-primary)]"
                          />
                        ) : null}
                        <span className="relative z-10">{type.label}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="senderName"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="senderName"
                    name="senderName"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full rounded-lg border-2 border-[var(--border-strong)] bg-white px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="senderEmail"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]"
                  >
                    Email *
                  </label>
                  <input
                    id="senderEmail"
                    name="senderEmail"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-lg border-2 border-[var(--border-strong)] bg-white px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="budgetRange"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]"
                >
                  Budget Range (Optional)
                </label>
                <select
                  id="budgetRange"
                  name="budgetRange"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border-2 border-[var(--border-strong)] bg-white px-3 py-2 text-sm text-[var(--ink-primary)]"
                >
                  <option value="">Select a range (optional)</option>
                  {BUDGET_RANGES.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contactMessage"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]"
                >
                  Project or Role Details *
                </label>
                <textarea
                  id="contactMessage"
                  name="message"
                  required
                  minLength={15}
                  maxLength={2500}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context, timeline, and what you're hoping to build..."
                  className="mt-1.5 w-full rounded-lg border-2 border-[var(--border-strong)] bg-white px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[var(--border-strong)] bg-[var(--ink-primary)] px-5 py-3 font-mono text-xs font-bold tracking-wider text-[var(--bg-paper)] transition-transform hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === "submitting" ? "SENDING..." : "SEND MESSAGE"}
              </button>

              {/* Status Feedback + Resilient 503 Direct-Email Fallback */}
              <AnimatePresence>
                {status === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    role="status"
                    className="mt-4 rounded-lg border-2 border-[var(--border-strong)] bg-[var(--pastel-mint)] p-3 text-sm font-medium text-[var(--ink-primary)]"
                  >
                    {feedback}
                  </motion.div>
                ) : null}

                {status === "error" ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    role="alert"
                    className="mt-4 rounded-lg border-2 border-[var(--border-strong)] bg-[var(--pastel-pink)] p-3 text-sm font-medium text-[var(--ink-primary)]"
                  >
                    {feedback}
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {status === "service_unavailable" ? (
                <div
                  role="alert"
                  className="mt-4 rounded-lg border-2 border-[var(--border-strong)] bg-white p-4 text-sm text-[var(--ink-primary)]"
                >
                  <div className="flex items-start gap-2 font-semibold">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{feedback}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${SITE_PROFILE.email}?subject=${encodeURIComponent(
                        `[Code With Zeke · ${inquiryType.toUpperCase()}] Inquiry from ${senderName || "Portfolio Visitor"}`
                      )}&body=${encodeURIComponent(
                        `Name: ${senderName}\nEmail: ${senderEmail}\nInquiry Type: ${inquiryType}\nBudget: ${budgetRange || "Not specified"}\n\n${message}`
                      )}`}
                      className="rounded-md border border-[var(--border-strong)] bg-[var(--pastel-mint)] px-3 py-1.5 font-mono text-xs font-bold"
                    >
                      Open Pre-Filled Email to {SITE_PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyDirectEmail}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-paper)] px-3 py-1.5 font-mono text-xs font-bold cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy Email
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : null}
            </form>

            {/* Always-visible Direct Email, Phone & Social Links Fallback */}
            <div className="mt-4 flex flex-col items-center gap-3 text-xs text-[var(--ink-muted)]">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="font-mono">Direct contact:</span>
                <button
                  type="button"
                  onClick={copyDirectEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-white px-3 py-1 font-mono text-xs font-bold text-[var(--ink-primary)] hover:bg-[var(--pastel-blue)] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      Copied {SITE_PROFILE.email}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      {SITE_PROFILE.email}
                    </>
                  )}
                </button>
                <span className="rounded-full border border-[var(--border-subtle)] bg-white px-3 py-1 font-mono text-xs font-semibold text-[var(--ink-secondary)]">
                  {SITE_PROFILE.phone}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                {SITE_PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[var(--border-strong)]/40 bg-white px-3 py-1 font-mono text-[11px] font-bold text-[var(--ink-primary)] transition-colors hover:bg-[var(--pastel-yellow)]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Polaroid */}
          <Reveal x={18} className="hidden justify-center lg:col-span-3 lg:flex">
            <motion.div
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
            >
              <PolaroidFrame
                src="/images/polaroid-desk.svg"
                alt="Studio monitor and coffee cup illustration"
                caption="let's ship something good"
                rotate="rotate-6"
                className="w-48"
              />
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
