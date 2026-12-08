import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppButton } from "@/components/cta";
import { EnquiryButton } from "@/components/enquiry";
import { CallbackForm } from "@/components/lead-forms";
import { PageHero } from "@/components/page-hero";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Our Hajj Office in Bangalore",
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
        intro="WhatsApp or call +91 90199 11662, or visit our office on Cunningham Road. We reply the same day."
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
              <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-green-700 hover:underline">
                Get directions →
              </a>
            </div>

            <div className="rounded-2xl border border-line p-6">
              <h2 className="flex items-center gap-2 font-bold text-green-900">
                <Phone className="size-5 text-gold-600" /> Call
              </h2>
              <ul className="mt-2 text-sm">
                <li>
                  <a href={site.phone.href} className="inline-flex min-h-11 items-center font-semibold text-green-700 hover:underline">
                    {site.phone.label}
                  </a>{" "}
                  <span className="text-muted">· Main line and WhatsApp</span>
                </li>
                {site.contacts.map((c) => (
                  <li key={c.name}>
                    <a href={c.href} className="inline-flex min-h-11 items-center font-semibold text-green-700 hover:underline">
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
              <ul className="mt-2 text-sm">
                {site.emails.map((e) => (
                  <li key={e}>
                    <a href={`mailto:${e}`} className="inline-flex min-h-11 items-center font-semibold text-green-700 hover:underline">
                      {e}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              <WhatsAppButton className="px-6 py-3.5" />
              <EnquiryButton variant="outline" className="px-6 py-3.5">
                Send an enquiry
              </EnquiryButton>
            </div>
          </div>

          <div className="space-y-8">
          <section id="call-back" aria-labelledby="call-back-title" className="scroll-mt-28 rounded-2xl border border-gold-400 bg-ivory p-6 shadow-card">
            <h2 id="call-back-title" className="text-2xl font-bold text-green-900">
              Request a call back
            </h2>
            <p className="mt-1 text-[15px] text-muted">Leave your number and Yasin Sharieff will call you within one working day.</p>
            <div className="mt-5">
              <CallbackForm />
            </div>
          </section>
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
        </div>
      </section>
    </>
  );
}
