import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { QuoteButton } from "@/components/quote";
import { fullAddress, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us | Hajj Office on Cunningham Road, Bangalore",
  description: `Visit or call J.S. Tours & Travels, ${fullAddress}. Speak to our Hajj team about Hajj 2027 packages.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", href: "/contact" }]}
        eyebrow="We're here to help"
        title={
          <>
            Speak to Our <span className="text-gold-gradient">Hajj Team</span>
          </>
        }
        intro="Visit our office on Cunningham Road, call us, or request a quotation and we will reach out to you."
      />

      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-5">
            <div className="rounded-2xl border border-line p-6">
              <h2 className="flex items-center gap-2 font-bold text-green-900">
                <MapPin className="size-5 text-gold-600" /> Office
              </h2>
              <address className="mt-3 text-sm not-italic leading-relaxed text-muted">
                {site.name}
                <br />
                {fullAddress}
              </address>
              <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-green-700 hover:underline">
                Get directions →
              </a>
            </div>

            <div className="rounded-2xl border border-line p-6">
              <h2 className="flex items-center gap-2 font-bold text-green-900">
                <Phone className="size-5 text-gold-600" /> Call
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href={site.phone.href} className="font-semibold text-green-700 hover:underline">
                    {site.phone.label}
                  </a>{" "}
                  <span className="text-muted">· Office</span>
                </li>
                {site.contacts.map((c) => (
                  <li key={c.name}>
                    <a href={c.href} className="font-semibold text-green-700 hover:underline">
                      {c.phone}
                    </a>{" "}
                    <span className="text-muted">· {c.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line p-6">
              <h2 className="flex items-center gap-2 font-bold text-green-900">
                <Mail className="size-5 text-gold-600" /> Email
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {site.emails.map((e) => (
                  <li key={e}>
                    <a href={`mailto:${e}`} className="font-semibold text-green-700 hover:underline">
                      {e}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              <QuoteButton className="px-6 py-3.5">Request Quotation</QuoteButton>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1f9d55] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#188a49]"
              >
                <MessageCircle className="size-4" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="min-h-96 overflow-hidden rounded-2xl border border-line shadow-card">
            <iframe
              title={`Map to ${site.name}`}
              src={site.mapEmbed}
              className="size-full min-h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
