import { fullAddress, site, whatsappLink } from "./site";
import { addOns, importantNotes, inclusions, packages, type HajjPackage } from "./packages";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const GREEN = "#1e5b3f";
const GOLD = "#c9a45c";

function shell(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f3f1ea;font-family:Arial,Helvetica,sans-serif;color:#1d2420">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f1ea;padding:24px 0"><tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden">
<tr><td style="background:${GREEN};padding:28px 32px;color:#fff">
<div style="font-size:22px;font-weight:bold;letter-spacing:.3px">${site.name}</div>
<div style="color:${GOLD};font-size:13px;margin-top:4px">${site.tagline} · Govt. Approved HGO for Hajj ${site.hajjYear}</div>
</td></tr>
<tr><td style="padding:28px 32px">
<h1 style="font-size:20px;margin:0 0 16px;color:${GREEN}">${title}</h1>
${body}
</td></tr>
<tr><td style="background:#faf7f0;padding:20px 32px;font-size:12px;color:#5d6862;line-height:1.6">
${esc(fullAddress)}<br/>
${site.contacts.map((c) => `${esc(c.name)}: ${c.phone}`).join(" · ")}<br/>
${site.emails.join(" | ")} · <a href="${site.url}" style="color:${GREEN}">jstours.com</a>
</td></tr>
</table></td></tr></table></body></html>`;
}

function list(items: readonly string[]) {
  return `<ul style="padding-left:18px;margin:8px 0 20px;line-height:1.7;font-size:14px">${items
    .map((i) => `<li>${esc(i)}</li>`)
    .join("")}</ul>`;
}

function packageBlock(p: HajjPackage) {
  const rows = p.itinerary
    .map(
      (s) =>
        `<tr><td style="padding:8px 10px;border-bottom:1px solid #e4e7e4;font-size:14px;white-space:nowrap">${esc(s.dates)}</td><td style="padding:8px 10px;border-bottom:1px solid #e4e7e4;font-size:14px;font-weight:${s.isHajj ? "bold" : "normal"}">${esc(s.stay)}</td><td style="padding:8px 10px;border-bottom:1px solid #e4e7e4;font-size:14px;text-align:right">${esc(s.days ?? "")}</td></tr>`,
    )
    .join("");
  return `<div style="border:1px solid #e4e7e4;border-radius:10px;padding:18px;margin:0 0 20px">
<div style="font-size:17px;font-weight:bold;color:${GREEN}">${esc(p.name)}</div>
<div style="font-size:13px;color:#5d6862;margin:4px 0 12px">${esc(p.duration)} · Departure ${esc(p.departure)} · Return ${esc(p.return)}<br/>Flight: ${site.airline} · ${esc(site.tents)}</div>
<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows}</table>
<p style="margin:12px 0 0"><a href="${site.url}/hajj-packages-2027/${p.slug}" style="color:${GREEN};font-weight:bold">View full itinerary →</a></p>
</div>`;
}

export function customerEmail(name: string, pkg: HajjPackage | undefined) {
  const pkgs = pkg ? [pkg] : packages;
  const body = `<p style="font-size:15px;line-height:1.6;margin:0 0 16px">Assalamu Alaikum ${esc(name)},</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 20px">JazakAllah Khair for your interest in Hajj ${site.hajjYear} with ${site.name}. ${
    pkg ? "Here are the details of the package you requested." : "Here are our Hajj 2027 packages."
  } Our team will call you shortly with a personalised quotation for 2, 3 or 4 sharing.</p>
${pkgs.map(packageBlock).join("")}
<h2 style="font-size:16px;color:${GREEN};margin:0">Package Includes</h2>
${list(inclusions)}
<h2 style="font-size:16px;color:${GREEN};margin:0">Optional Upgrades</h2>
${list(addOns.map((a) => a.text))}
<h2 style="font-size:16px;color:${GREEN};margin:0">Important Notes</h2>
${list(importantNotes)}
<p style="margin:24px 0 8px"><a href="${whatsappLink()}" style="background:${GREEN};color:#fff;padding:12px 22px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block">Chat with us on WhatsApp</a></p>
<p style="font-size:12px;color:#5d6862;line-height:1.6">For your security, we share bank and payment details only over a verified phone call from our office numbers listed below.</p>`;
  return {
    subject: pkg ? `Your Hajj ${site.hajjYear} details: ${pkg.name}` : `Your Hajj ${site.hajjYear} package details`,
    html: shell(pkg ? pkg.name : `Hajj ${site.hajjYear} Packages`, body),
  };
}

export function teamEmail(lead: { name: string; email: string; phone: string; page: string }, pkg: HajjPackage | undefined) {
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Package", pkg ? `${pkg.name} (${pkg.duration})` : "General enquiry"],
    ["Page", lead.page],
    ["Received", new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })],
  ];
  const body = `<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 10px;border-bottom:1px solid #e4e7e4;font-size:14px;color:#5d6862;width:120px">${k}</td><td style="padding:8px 10px;border-bottom:1px solid #e4e7e4;font-size:14px;font-weight:bold">${esc(v)}</td></tr>`,
    )
    .join("")}</table>
<p style="margin:20px 0 0"><a href="https://wa.me/${lead.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}" style="color:${GREEN};font-weight:bold">WhatsApp this lead →</a></p>`;
  return {
    subject: `New quotation request: ${pkg ? pkg.name : "General"} | ${lead.name}`,
    html: shell("New Quotation Request", body),
  };
}
