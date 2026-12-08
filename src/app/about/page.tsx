import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, FileCheck2 } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { InterestForm } from "@/components/lead-forms";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { PhotoGallery } from "@/components/testimonials";
import { hasCertificate } from "@/lib/certificate";
import { site } from "@/lib/site";
import { officePhotos } from "@/lib/testimonials";

export const metadata: Metadata = {
  title: "About Us: Serving Hujjaj since 2006",
  description: `J.S. Tours & Travels has taken pilgrims for Hajj and Umrah from Bangalore since April 2006. Eligible Hajj Group Organiser for Haj 2027, Reg. No. ${site.registration.short}.`,
  alternates: { canonical: "/about" },
};

const partners = [
  { name: "J. Salim Shariff", role: "Partner", phone: site.contacts[0] },
  { name: "Abdur Rahman", role: "Partner and group leader, over 20 years of Hajj experience", phone: site.contacts[1] },
  { name: "Wajid Shariff Akhil", role: "Partner", phone: site.contacts[2] },
];

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "About", href: "/about" }]} eyebrow={site.tagline} title="Serving Hujjaj from Bangalore since 2006"
        image="pilgrimCare"
      />

      <section className="py-14 lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="space-y-4 text-base leading-relaxed text-muted lg:text-[17px]">
              <p>
                J.S. Tours &amp; Travels began taking pilgrims for Hajj and Umrah from Bangalore in April 2006. Today we are an
                Eligible Hajj Group Organiser for Haj 2027, approved by the Ministry of Minority Affairs, Govt. of India.
              </p>
            </div>
            <div className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-mint-50 p-5 text-[15px]">
              <BadgeCheck className="size-6 shrink-0 text-green-700" />
              <span>
                <strong className="text-green-900">Reg. No. {site.registration.full}</strong> ({site.registration.category}).
                Certificate of Eligibility dated {site.registration.certificateDate}. Listed in the Ministry notice
                &ldquo;Selection of HGOs for Haj 2027&rdquo;, dated {site.registration.ministryListDate}. GSTIN {site.gstin}.
              </span>
            </div>
            {hasCertificate && (
              <a
                href={site.certificate}
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-green-700 px-5 text-sm font-semibold text-white hover:bg-green-800"
              >
                <FileCheck2 className="size-4" /> Download our Haj 2027 certificate (PDF)
              </a>
            )}
          </div>
          <div className="mx-auto w-full max-w-xl lg:max-w-none">
            <Image
              src="/images/hgo-hajj-2027-announcement-home.jpg"
              alt="Alhamdulillah: J.S. Tours & Travels, Eligible Hajj Group Organiser (HGO) for Hajj 2027, approved by the Ministry of Minority Affairs, Govt. of India. Hajj 2027 bookings open."
              width={1448}
              height={1086}
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 576px, 100vw"
              className="h-auto w-full rounded-2xl shadow-card"
            />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 lg:py-24">
        <div className="container-x">
          <SectionHeading
            title={
              <>
                The <em>partners</em>
              </>
            }
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {partners.map((p) => (
              <li key={p.name} className="rounded-2xl border border-line bg-white p-6">
                <p className="text-lg font-bold text-green-900">{p.name}</p>
                <p className="mt-1 text-[15px] text-muted">{p.role}</p>
                <a href={p.phone.href} className="mt-3 inline-flex min-h-11 items-center text-[15px] font-semibold text-green-700 hover:underline">
                  {p.phone.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 lg:py-24">
        <div className="container-x">
          <SectionHeading
            title={
              <>
                Visit our <em>office</em>
              </>
            }
            intro="No. 9/1, Flat G-1A, Commerce House Building, Cunningham Road, Bengaluru 560052."
          />
          <div className="mt-8 h-96 overflow-hidden rounded-2xl border border-line shadow-card">
            <iframe title={`Map to ${site.name}`} src={site.mapEmbed} className="size-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      <PhotoGallery
        title={
          <>
            Our <em>office</em> and team
          </>
        }
        photos={officePhotos}
      />

      <section aria-labelledby="interest-title" className="bg-mint-50 py-14 lg:py-20">
        <div className="container-x max-w-4xl">
          <h2 id="interest-title" className="text-2xl font-bold text-green-900 sm:text-3xl">
            Planning Hajj 2028 or Umrah?
          </h2>
          <p className="mt-2 text-[15px] text-muted lg:text-base">
            Leave your WhatsApp number and we&apos;ll tell you as soon as dates and packages are announced.
          </p>
          <div className="mt-6">
            <InterestForm />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
