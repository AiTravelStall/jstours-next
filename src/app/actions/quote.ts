"use server";

import { Resend } from "resend";
import { z } from "zod";
import { customerEmail, teamEmail } from "@/lib/email";
import { getPackage } from "@/lib/packages";

export type QuoteState = { status: "idle" | "success" | "error"; message?: string; email?: string };

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(80),
  email: z.email("Please enter a valid email address.").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{8,16}$/, "Please enter a valid phone number."),
  package: z.string().max(80).optional(),
  page: z.string().max(200).optional(),
});

export async function requestQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  // Honeypot and minimum fill time to keep bots out without a captcha.
  if (formData.get("company")) return { status: "success" };
  const startedAt = Number(formData.get("startedAt"));
  if (startedAt && Date.now() - startedAt < 2500) return { status: "error", message: "Please try again." };

  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Please check your details." };
  }

  const { name, email, phone, page = "" } = parsed.data;
  const pkg = parsed.data.package ? getPackage(parsed.data.package) : undefined;

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL ?? "J.S. Tours & Travels <hajj@jstours.com>";
  const team = (process.env.QUOTE_TO_EMAIL ?? "jshajumrah@gmail.com").split(",").map((s) => s.trim());

  if (!apiKey) {
    console.warn("[quote] RESEND_API_KEY not set; lead not emailed:", { name, email, phone, pkg: pkg?.slug, page });
    if (process.env.NODE_ENV === "production") {
      return { status: "error", message: "We couldn't send your request right now. Please call or WhatsApp us." };
    }
    return { status: "success", email };
  }

  const resend = new Resend(apiKey);
  const lead = { name, email, phone, page };
  const toTeam = teamEmail(lead, pkg);
  const toCustomer = customerEmail(name, pkg);

  const [teamRes, customerRes] = await Promise.all([
    resend.emails.send({ from, to: team, replyTo: email, subject: toTeam.subject, html: toTeam.html }),
    resend.emails.send({ from, to: email, replyTo: team[0], subject: toCustomer.subject, html: toCustomer.html }),
  ]);

  if (teamRes.error) {
    console.error("[quote] team email failed", teamRes.error);
    return { status: "error", message: "We couldn't send your request right now. Please call or WhatsApp us." };
  }
  if (customerRes.error) console.error("[quote] customer email failed", customerRes.error);

  return { status: "success", email };
}
