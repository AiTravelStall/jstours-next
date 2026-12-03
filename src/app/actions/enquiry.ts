"use server";

import { z } from "zod";
import { deliverLead } from "@/lib/leads";
import { getPackage } from "@/lib/packages";

export type EnquiryState = { status: "idle" | "success" | "error"; message?: string; email?: string };

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => v || undefined);

const schema = z.object({
  form: z.enum(["enquiry", "callback", "guide", "interest"]).default("enquiry"),
  name: z.string().trim().min(2, "Please enter your name.").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{8,16}$/, "Please enter a valid WhatsApp or phone number."),
  email: z.union([z.literal(""), z.email("Please enter a valid email address, or leave it empty.").max(120)]).optional(),
  package: optional(80),
  travellers: optional(4),
  bestTime: optional(40),
  interest: optional(40),
  page: optional(300),
  utmSource: optional(100),
  utmMedium: optional(100),
  utmCampaign: optional(150),
});

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot and minimum fill time to keep bots out without a captcha.
  if (formData.get("company")) return { status: "success" };
  const startedAt = Number(formData.get("startedAt"));
  if (startedAt && Date.now() - startedAt < 2500) return { status: "error", message: "Please try again." };

  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Please check your details." };
  }

  const { package: slug, email, page = "", ...rest } = parsed.data;
  const pkg = slug ? getPackage(slug) : undefined;

  const ok = await deliverLead({ ...rest, email: email || undefined, page }, pkg);
  if (!ok) {
    return { status: "error", message: "We couldn't send your request right now. Please call or WhatsApp us on +91 90199 11662." };
  }
  return { status: "success", email: email || undefined };
}
