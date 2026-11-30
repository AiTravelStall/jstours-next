import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, HandHeart, ShieldCheck, Users } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | Govt. Approved Hajj Group Organiser, Bangalore",
  description:
    "J.S. Tours & Travels has served Hujjaj from Bangalore for more than a decade and is selected as an Eligible Hajj Group Organiser (HGO) for Hajj 2027 by the Ministry of Minority Affairs, Govt of India.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: ShieldCheck, title: "Trusted & Reliable", text: "A Govt. of India approved Hajj Group Organiser with more than ten years of Hajj service." },
  { icon: Users, title: "Experienced Haji Operator", text: "Our Group Leader travels with every group for the entire journey, with scholars for guidance." },
  { icon: HandHeart, title: "Committed for Best Haj Service", text: "Five-star hotels closest to the Haramain and VIP Tents 'A' Category Zone 1 for every Haji." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About Us", href: "/about" }]}
        eyebrow="Haj, Umrah & Ziarath"
        title={
          <>
            Serving the Guests of Allah <span className="text-gold-gradient">for over a Decade</span>
          </>
        }
        intro="J.S. Tours & Travels is a Bangalore-based Hajj and Umrah operator, known for premium Hajj with the closest five-star hotels to the Haram."
      />

      <section className="py-16 lg:py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Alhamdulillah"
              title={
                <>
                  Selected as an <em>Eligible Hajj Group Organiser</em> for Hajj 2027
                </>
              }
            />
            <div className="mt-6 space-y-4 leading-relaxed text-muted">
              <p>
                With immense gratitude to Allah Subhanahu wa Ta&apos;ala, we are proud to announce that J.S. Tours &amp; Travels
                has been selected as an Eligible Hajj Group Organiser (HGO) for Hajj 2027, approved by the Ministry of Minority
                Affairs, Govt of India.
              </p>
              <p>
                For more than ten years, families from Bangalore and across Karnataka have trusted us with the most important
                journey of their lives. We have built our service around one belief: proximity and comfort free the heart for
                worship. That is why we choose Hotel Fairmont in Makkah, Hotel Biltmore (Ex. Oberoi) in Madinah, and VIP Tents
                &apos;A&apos; Category Zone 1 in Mina.
              </p>
              <p>
                From visa endorsement to your return, our Group Leader accompanies you for the entire journey, and Ziyarat of
                the holy places is conducted with scholar guidance.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3 rounded-xl border border-line bg-mint-50 p-4 text-sm">
              <BadgeCheck className="size-6 shrink-0 text-green-700" />
              <span>
                <strong className="text-green-900">{site.legalName}</strong> · GSTIN {site.gstin}
              </span>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border-[3px] border-green-600/50 p-2 shadow-card">
            <Image
              src="/images/hgo-hajj-2027-announcement.jpg"
              alt="Announcement: J.S. Tours & Travels selected as Eligible Hajj Group Organiser for Hajj 2027, approved by Ministry of Minority Affairs, Govt of India"
              width={1024}
              height={1536}
              sizes="(min-width: 1024px) 448px, 100vw"
              className="h-auto w-full rounded-xl"
            />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading
            align="center"
            title={
              <>
                What We <em>Stand For</em>
              </>
            }
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl bg-white p-7 text-center shadow-card">
                <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-green-700 text-gold-400">
                  <Icon className="size-7" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-green-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading
            title={
              <>
                Our <em>Team</em>
              </>
            }
            intro="Speak directly with the people who will look after your Hajj."
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {site.contacts.map((c) => (
              <li key={c.name} className="rounded-2xl border border-line p-6">
                <p className="text-lg font-bold text-green-900">{c.name}</p>
                <a href={c.href} className="mt-2 inline-block text-sm font-semibold text-green-700 hover:underline">
                  {c.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
