import Link from "next/link";
import { FileCheck2, Mail, MapPin, Phone } from "lucide-react";
import { FooterInterest } from "./footer-interest";
import { Logo } from "./logo";
import { StarPattern } from "./ornaments";
import { Year } from "./year";
import { hasCertificate } from "@/lib/certificate";
import { fullAddress, site } from "@/lib/site";

const links = [
  { label: "Packages", href: "/hajj-packages-2027" },
  { label: "Hotels", href: "/hotels" },
  { label: "Hajj Guide", href: "/hajj-guide/day-by-day" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Refund policy", href: "/refund-policy" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy-policy" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-green-950 pb-24 text-white/75 lg:pb-24 print:hidden">
      <StarPattern id="footer-pattern" className="pointer-events-none absolute inset-0 text-gold-400/[0.05]" />
      <div className="container-x relative grid gap-8 py-12 md:grid-cols-2 md:gap-10 md:py-14 lg:grid-cols-[1.5fr_0.8fr_1.4fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
            {site.name} · {site.tagline} · Serving Hujjaj since {site.servingSince} · Govt. approved HGO for Haj{" "}
            {site.hajjYear}, Reg. No. {site.registration.short} · GSTIN {site.gstin}
          </p>
          {hasCertificate && (
          <a
            href={site.certificate}
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-gold-400 hover:text-gold-200"
          >
            <FileCheck2 className="size-4" /> View our Haj 2027 certificate
          </a>
          )}
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-gold-400">Links</h2>
          <ul className="mt-3 grid grid-cols-2 text-[15px] md:grid-cols-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex min-h-11 items-center hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-gold-400">Visit or call</h2>
          <address className="mt-4 space-y-3 text-[15px] not-italic">
            <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-white">
              <MapPin className="mt-1 size-4 shrink-0 text-gold-400" />
              <span>{fullAddress}</span>
            </a>
            <a href={site.phone.href} className="flex min-h-11 items-center gap-2.5 font-semibold text-white">
              <Phone className="size-4 shrink-0 text-gold-400" />
              Main line and WhatsApp: {site.phone.label}
            </a>
            {site.contacts.map((c) => (
              <a key={c.name} href={c.href} className="flex min-h-11 items-center gap-2.5 hover:text-white">
                <Phone className="size-4 shrink-0 text-gold-400/70" />
                {c.name} · {c.phone}
              </a>
            ))}
            {site.emails.map((e) => (
              <a key={e} href={`mailto:${e}`} className="flex min-h-11 items-center gap-2.5 hover:text-white">
                <Mail className="size-4 shrink-0 text-gold-400" />
                {e}
              </a>
            ))}
          </address>
        </div>
      </div>
      <FooterInterest />
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> {site.name}. All rights reserved.
          </p>
          <p>Bank details are shared only on a verified call from our office numbers.</p>
        </div>
      </div>
    </footer>
  );
}
