import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./logo";
import { StarPattern } from "./ornaments";
import { packages } from "@/lib/packages";
import { fullAddress, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-green-950 pb-24 text-white/75 lg:pb-0">
      <StarPattern id="footer-pattern" className="pointer-events-none absolute inset-0 text-gold-400/[0.05]" />
      <div className="container-x relative grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Trusted &amp; Reliable · Experienced Haji Operator · Committed for Best Haj Service. Selected as an Eligible Hajj
            Group Organiser (HGO) for Hajj 2027, approved by the Ministry of Minority Affairs, Govt of India.
          </p>
          <p className="mt-4 text-xs text-white/50">GSTIN: {site.gstin}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-400">Hajj 2027</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {packages.map((p) => (
              <li key={p.slug}>
                <Link href={`/hajj-packages-2027/${p.slug}`} className="hover:text-white">
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/hajj-packages-2027" className="hover:text-white">
                Compare all packages
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-400">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/faq" className="hover:text-white">Hajj FAQs</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-400">Visit Our Office</h2>
          <address className="mt-4 space-y-3 text-sm not-italic">
            <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-white">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" />
              <span>{fullAddress}</span>
            </a>
            {site.contacts.map((c) => (
              <a key={c.name} href={c.href} className="flex gap-2.5 hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold-400" />
                <span>
                  {c.name} · {c.phone}
                </span>
              </a>
            ))}
            {site.emails.map((e) => (
              <a key={e} href={`mailto:${e}`} className="flex gap-2.5 hover:text-white">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold-400" />
                <span>{e}</span>
              </a>
            ))}
          </address>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.hajjYear} {site.name}. All rights reserved.</p>
          <p>Bank and payment details are shared only over a verified call from our office numbers.</p>
        </div>
      </div>
    </footer>
  );
}
