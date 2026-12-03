import { fullAddress, inr, site, whatsappLink } from "./site";
import { aziziyaNote, included, notIncluded, packages, sharing, taxNote, type HajjPackage } from "./packages";
import type { Lead } from "./leads";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const GREEN = "#123d2a";
const GOLD = "#c9a45c";

function shell(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f3f1ea;font-family:Arial,Helvetica,sans-serif;color:#1d2420">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f1ea;padding:24px 0"><tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden">
<tr><td style="background:${GREEN};padding:28px 32px;color:#fff">
<div style="font-size:22px;font-weight:bold;letter-spacing:.3px">${site.name}</div>
<div style="color:${GOLD};font-size:13px;margin-top:4px">Govt. approved Hajj Group Organiser for Haj ${site.hajjYear} · Reg. No. ${site.registration.short}</div>
</td></tr>
<tr><td style="padding:28px 32px">
<h1 style="font-size:20px;margin:0 0 16px;color:${GREEN}">${title}</h1>
${body}
</td></tr>
<tr><td style="background:#faf7f0;padding:20px 32px;font-size:12px;color:#5d6862;line-height:1.6">
${esc(fullAddress)}<br/>
Main line and WhatsApp: ${site.phone.label}<br/>
${site.emails.join(" | ")} · <a href="${site.url}" style="color:${GREEN}">jstours.com</a>
</td></tr>
</table></td></tr></table></body></html>`;
}

function list(items: readonly string[]) {
  return `<ul style="padding-left:18px;margin:8px 0 20px;line-height:1.7;font-size:14px">${items
    .map((i) => `<li>${esc(i)}</li>`)
    .join("")}</ul>`;
}

const td = "padding:8px 10px;border-bottom:1px solid #e4e7e4;font-size:14px";

function packageBlock(p: HajjPackage) {
  const stays = p.itinerary
    .map(
      (s) =>
        `<tr><td style="${td};white-space:nowrap">${esc(s.dates)}</td><td style="${td}">${esc(s.city)}</td><td style="${td};font-weight:${s.isHajj ? "bold" : "normal"}">${esc(s.stay)}</td></tr>`,
    )
    .join("");
  const prices = sharing
    .map((s) => `<tr><td style="${td}">${s.label}, per person</td><td style="${td};text-align:right;font-weight:bold">${inr(p.prices[s.key])}</td></tr>`)
    .join("");
  return `<div style="border:1px solid #e4e7e4;border-radius:10px;padding:18px;margin:0 0 20px">
<div style="font-size:17px;font-weight:bold;color:${GREEN}">${esc(p.name)}${p.recommended ? ` <span style="color:${GOLD};font-size:13px">(Recommended)</span>` : ""}</div>
<div style="font-size:13px;color:#5d6862;margin:4px 0 12px">${esc(p.duration)} · ${esc(p.dates)}<br/>Saudi Airlines, Bengaluru to Jeddah · ${esc(site.tents)}</div>
<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${stays}</table>
<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-top:12px">${prices}</table>
<p style="font-size:12px;color:#5d6862;margin:8px 0 0">${esc(taxNote)}</p>
${p.aziziya ? `<p style="font-size:12px;color:#5d6862;margin:6px 0 0">${esc(aziziyaNote)}</p>` : ""}
<p style="margin:12px 0 0"><a href="${site.url}/hajj-packages-2027/${p.slug}" style="color:${GREEN};font-weight:bold">See the full package →</a></p>
</div>`;
}

export function customerEmail(name: string, pkg: HajjPackage | undefined) {
  const pkgs = pkg ? [pkg] : packages;
  const body = `<p style="font-size:15px;line-height:1.6;margin:0 0 16px">Assalamu alaikum ${esc(name)},</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 20px">JazakAllah khair for your interest in Hajj ${site.hajjYear} with ${site.name}. ${
    pkg ? "Here are the details of the package you asked about." : "Here are our Hajj 2027 packages."
  } Yasin Sharieff from our team will call you within one working day.</p>
${pkgs.map(packageBlock).join("")}
<h2 style="font-size:16px;color:${GREEN};margin:0">Included</h2>
${list(included)}
<h2 style="font-size:16px;color:${GREEN};margin:0">Not included</h2>
${list(notIncluded)}
<p style="font-size:14px;line-height:1.6;margin:0 0 8px"><strong>Last date to book: ${site.bookBy}.</strong> Advance of ${inr(site.advance)} per person at booking.</p>
<p style="margin:24px 0 8px"><a href="${whatsappLink()}" style="background:${GREEN};color:#fff;padding:12px 22px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block">WhatsApp us on ${site.phone.label}</a></p>
<p style="font-size:12px;color:#5d6862;line-height:1.6">Bank details are shared only on a verified call from our office numbers. Never pay anyone who contacts you from another number.</p>`;
  return {
    subject: pkg ? `Your Hajj ${site.hajjYear} details: ${pkg.name}` : `Your Hajj ${site.hajjYear} package details`,
    html: shell(pkg ? pkg.name : `Hajj ${site.hajjYear} packages`, body),
  };
}

const formLabel: Record<string, string> = {
  enquiry: "Enquiry",
  callback: "Call-back request",
  guide: "Free Hajj guide request (send the PDF on WhatsApp)",
  interest: "Hajj 2028 / Umrah interest",
};

export function teamEmail(lead: Lead, pkg: HajjPackage | undefined) {
  const rows: [string, string | undefined][] = [
    ["Form", formLabel[lead.form] ?? lead.form],
    ["Name", lead.name],
    ["WhatsApp / phone", lead.phone],
    ["Email", lead.email],
    ["Package", pkg ? `${pkg.name} (${pkg.duration})` : undefined],
    ["Travellers", lead.travellers],
    ["Best time to call", lead.bestTime],
    ["Interest", lead.interest],
    ["Page", lead.page],
    ["UTM", [lead.utmSource, lead.utmMedium, lead.utmCampaign].filter(Boolean).join(" / ") || undefined],
    ["Received", new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })],
  ];
  const body = `<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows
    .filter((r): r is [string, string] => Boolean(r[1]))
    .map(([k, v]) => `<tr><td style="${td};color:#5d6862;width:140px">${k}</td><td style="${td};font-weight:bold">${esc(v)}</td></tr>`)
    .join("")}</table>
<p style="margin:20px 0 0"><a href="https://wa.me/${lead.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}" style="color:${GREEN};font-weight:bold">WhatsApp this lead →</a></p>`;
  return {
    subject: `New ${formLabel[lead.form] ?? "lead"}: ${pkg ? pkg.name : "General"} | ${lead.name}`,
    html: shell(`New ${formLabel[lead.form] ?? "lead"}`, body),
  };
}
