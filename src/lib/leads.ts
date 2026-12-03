import { Resend } from "resend";
import { customerEmail, teamEmail } from "./email";
import type { HajjPackage } from "./packages";

export type Lead = {
  form: string;
  name: string;
  phone: string;
  email?: string;
  travellers?: string;
  bestTime?: string;
  interest?: string;
  page: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
};

type Channel = { name: string; ok: boolean };

const istNow = () => {
  const d = new Date();
  return {
    // YYYY-MM-DD, which Sheets never confuses for a US month/day date.
    date: d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }),
    time: d.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour12: false }),
  };
};

/** Email to the team (and the pilgrim, when they gave an email) through Resend. */
async function sendEmails(lead: Lead, pkg: HajjPackage | undefined): Promise<Channel | null> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  const resend = new Resend(apiKey);
  const from = process.env.QUOTE_FROM_EMAIL ?? "J.S. Tours & Travels <hajj@jstours.com>";
  const team = (process.env.QUOTE_TO_EMAIL ?? "jshajumrah@gmail.com").split(",").map((s) => s.trim());

  const toTeam = teamEmail(lead, pkg);
  const [teamRes] = await Promise.all([
    resend.emails.send({ from, to: team, replyTo: lead.email || undefined, subject: toTeam.subject, html: toTeam.html }),
    lead.email
      ? resend.emails
          .send({ from, to: lead.email, replyTo: team[0], ...customerEmail(lead.name, pkg) })
          .then((r) => r.error && console.error("[lead] customer email failed", r.error))
      : null,
  ]);
  if (teamRes.error) console.error("[lead] team email failed", teamRes.error);
  return { name: "email", ok: !teamRes.error };
}

/**
 * Sheets treats values starting with = + - @ as formulas: "+91 …" shows #ERROR!, and a visitor
 * could type a formula into a field. A leading apostrophe makes Sheets store the value as text.
 */
const asSheetText = (v: string) => (/^[=+\-@]/.test(v) ? `'${v}` : v);

/**
 * Appends a row to the leads Google Sheet through an Apps Script web app
 * (see docs/leads-sheet.gs for the script to deploy).
 */
async function appendToSheet(lead: Lead, pkg: HajjPackage | undefined): Promise<Channel | null> {
  const url = process.env.LEADS_SHEET_WEBHOOK_URL;
  if (!url) return null;
  const { date, time } = istNow();
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: process.env.LEADS_SHEET_SECRET ?? "",
        date,
        time,
        ...Object.fromEntries(
          Object.entries({
            name: lead.name,
            phone: lead.phone,
            email: lead.email ?? "",
            package: pkg?.name ?? "",
            travellers: lead.travellers ?? "",
            form: lead.form,
            page: lead.page,
            bestTime: lead.bestTime ?? "",
            interest: lead.interest ?? "",
            utmSource: lead.utmSource ?? "",
            utmMedium: lead.utmMedium ?? "",
            utmCampaign: lead.utmCampaign ?? "",
          }).map(([k, v]) => [k, asSheetText(v)]),
        ),
      }),
      redirect: "follow",
    });
    // Apps Script answers 200 even on errors, so check the body it sends back.
    const ok = res.ok && (await res.text()).trim() === "ok";
    if (!ok) console.error("[lead] sheet webhook failed", res.status);
    return { name: "sheet", ok };
  } catch (e) {
    console.error("[lead] sheet webhook error", e);
    return { name: "sheet", ok: false };
  }
}

/** WhatsApp alert to the team through CallMeBot (free, personal-use WhatsApp API). */
async function whatsappAlert(lead: Lead, pkg: HajjPackage | undefined): Promise<Channel | null> {
  const phone = process.env.WHATSAPP_ALERT_PHONE;
  const apikey = process.env.CALLMEBOT_API_KEY;
  if (!phone || !apikey) return null;
  const text = [
    lead.form === "callback"
      ? "New call-back request"
      : lead.form === "guide"
        ? "New free guide request: send the Hajj guide PDF on WhatsApp"
        : `New ${lead.form} lead`,
    `${lead.name} · ${lead.phone}`,
    pkg ? `Package: ${pkg.name}` : null,
    lead.travellers ? `Travellers: ${lead.travellers}` : null,
    lead.bestTime ? `Best time: ${lead.bestTime}` : null,
    lead.utmSource ? `Source: ${lead.utmSource}/${lead.utmMedium ?? ""}` : null,
    `https://wa.me/${lead.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}`,
  ]
    .filter(Boolean)
    .join("\n");
  try {
    const res = await fetch(
      `https://api.callmebot.com/whatsapp.php?${new URLSearchParams({ phone, text, apikey })}`,
    );
    if (!res.ok) console.error("[lead] whatsapp alert failed", res.status);
    return { name: "whatsapp", ok: res.ok };
  } catch (e) {
    console.error("[lead] whatsapp alert error", e);
    return { name: "whatsapp", ok: false };
  }
}

/** Sends the lead to every configured channel. Returns true when at least one channel captured it. */
export async function deliverLead(lead: Lead, pkg: HajjPackage | undefined) {
  const results = (await Promise.all([sendEmails(lead, pkg), appendToSheet(lead, pkg), whatsappAlert(lead, pkg)])).filter(
    (r): r is Channel => r !== null,
  );
  if (results.length === 0) {
    console.warn("[lead] no lead channels configured; lead only logged:", lead, pkg?.slug);
    return process.env.NODE_ENV !== "production";
  }
  return results.some((r) => r.ok);
}
