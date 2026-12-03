import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  FileCheck2,
  HandHeart,
  ShieldCheck,
  Stethoscope,
  Tent,
  Users,
  X,
} from "lucide-react";
import { CallButton, WhatsAppButton } from "@/components/cta";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { EightPointStar, StarPattern } from "@/components/ornaments";
import { PackageCard } from "@/components/package-card";
import { PriceTable } from "@/components/price-table";
import { SectionHeading } from "@/components/section-heading";
import { hasCertificate } from "@/lib/certificate";
import { homeFaqs } from "@/lib/faqs";
import { bookingSteps, fromPrice, hotels, included, notIncluded, packages } from "@/lib/packages";
import { inr, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Hajj Packages 2027 from Bangalore | J.S. Tours & Travels" },
  description: site.description,
  alternates: { canonical: "/" },
};

const stats = [
  { value: "Since 2006", label: "Serving Hujjaj" },
  { value: "Govt. approved HGO", label: `Reg. No. ${site.registration.short}` },
  { value: "Fairmont & Biltmore", label: "Makkah and Madinah" },
  { value: "VIP 'A' tents", label: "Mina Zone 1" },
];

const reasons = [
  {
    icon: Building2,
    title: "Fairmont Makkah and Biltmore Madinah.",
    text: "Hotel Fairmont sits in the Makkah Clock Tower, facing Masjid al-Haram. Hotel Biltmore (formerly Oberoi) stands beside Masjid an-Nabawi.",
  },
  { icon: Tent, title: "VIP tents in Mina.", text: "'A' category tents in Zone 1 for the 5 days of Hajj, on every package." },
  {
    icon: ShieldCheck,
    title: "Approved for Haj 2027.",
    text: `Selected by the Ministry of Minority Affairs, Govt. of India. Reg. No. ${site.registration.short}.`,
  },
  { icon: Users, title: "An experienced group leader.", text: "Over 20 years of Hajj experience, with you from Bangalore and back." },
  {
    icon: Stethoscope,
    title: "A doctor with the group.",
    text: "Medical support through the journey, and rooms near the lift for elderly pilgrims on request.",
  },
  {
    icon: HandHeart,
    title: "Daily comforts handled.",
    text: "Three buffet meals a day, unlimited laundry, 5 litres of Zamzam and a Hajj kit for every pilgrim.",
  },
];

const concerns: { q: string; a: string; certificate?: boolean }[] = [
  {
    q: "Is this operator genuine?",
    a: `Govt. approved HGO for Haj 2027, Reg. No. ${site.registration.short}. Serving Hujjaj from our Cunningham Road office since 2006.`,
    certificate: true,
  },
  {
    q: "My parents struggle to walk far",
    a: "A doctor travels with the group. Rooms near the lift on request. The Fairmont faces the Haram, and the Biltmore stands beside Masjid an-Nabawi.",
  },
  {
    q: "Will there be hidden costs?",
    a: "Every price, extra and exclusion is listed on this page. GST 5% and TCS 2% are the only additions to the package price.",
  },
  {
    q: "We don't know the rituals well",
    a: "A scholar takes you through every ritual at our pre-Hajj meeting in Bangalore, and our group leader guides you on the ground.",
  },
  { q: "What about Mina?", a: "VIP 'A' category tents in Zone 1 on every package." },
  { q: "What will we eat?", a: "Breakfast, lunch and dinner every day, hotel buffets of Indian and international dishes." },
];

const stays: { id: keyof typeof hotels; text: string }[] = [
  { id: "fairmont", text: "In the Abraj Al Bait (Makkah Clock Tower) complex facing Masjid al-Haram. Platinum 13 and Signature 20." },
  { id: "biltmore", text: "Beside Masjid an-Nabawi. Platinum 13 and Signature 20." },
  { id: "makkah-hotel", text: "Platinum 13, before Hajj." },
  { id: "makkah-tower", text: "Gold 30." },
  { id: "madina-hilton", text: "Gold 30." },
  { id: "aziziya", text: "Before and after the 5 days of Hajj on Signature 20 and Gold 30. Rooms shared 4 or 5 to a room." },
];

const hajjDays = [
  { day: "8 Dhul Hijjah", title: "Yawm at-Tarwiyah", text: "Ihram and proceed to Mina. Rest in VIP 'A' Category Zone 1 tents." },
  { day: "9 Dhul Hijjah", title: "Day of Arafah", text: "Wuquf at Arafat, the heart of Hajj, then the night at Muzdalifah." },
  {
    day: "10 Dhul Hijjah",
    title: "Eid al-Adha",
    text: "Rami of Jamarat al-Aqabah, Qurbani, Halq and Tawaf al-Ziyarah. Qurbani arranged on request, SAR 750 per person.",
  },
  { day: "11 to 12 Dhul Hijjah", title: "Days of Tashreeq", text: "Rami of the three Jamarat while staying in Mina, then return to Makkah." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-luxe text-white">
        <StarPattern id="hero-pattern" className="pointer-events-none absolute inset-0 text-gold-400/[0.08]" />
        <EightPointStar className="pointer-events-none absolute -bottom-40 -left-40 size-[28rem] text-white/[0.05]" />
        <div className="container-x relative grid items-center gap-12 py-10 md:py-16 lg:grid-cols-[1.25fr_1fr] lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-white/5 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-gold-400">
              Hajj 2027 · 1448 AH · Bookings open
            </p>
            <h1 className="mt-5 text-[2rem] font-bold leading-[1.15] tracking-tight text-balance sm:text-5xl lg:text-[3.1rem]">
              Hajj 2027 from Bangalore, with a <span className="text-gold-gradient">Government-approved</span> Hajj Group
              Organiser
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Three packages of 13, 20 and 30 days. Saudi Airlines direct from Bengaluru to Jeddah on 10 May 2027, VIP
              &apos;A&apos; category tents in Mina Zone 1, and a group leader with over 20 years of Hajj experience.{" "}
              <strong className="text-white">From {inr(fromPrice)} per person</strong>, plus 5% GST and 2% TCS.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/hajj-packages-2027"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-gold-metal px-6 py-3.5 text-[15px] font-semibold transition hover:brightness-105"
              >
                See packages and prices <ArrowRight className="size-4" />
              </Link>
              <WhatsAppButton className="min-h-12 px-6 py-3.5 text-[15px]">WhatsApp us</WhatsAppButton>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:divide-x lg:divide-white/20">
              {stats.map((s) => (
                <div key={s.value} className="lg:px-4 lg:first:pl-0">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block text-lg font-bold leading-snug text-gold-200">{s.value}</span>
                    <span className="mt-0.5 block text-sm text-white/75">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md pt-14 lg:max-w-none">
            <p lang="ar" dir="rtl" className="absolute right-0 top-0 font-arabic text-3xl text-gold-400/90 sm:text-4xl">
              لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ
            </p>
            <div className="relative mx-auto aspect-[4/5] w-full overflow-hidden arch border-[3px] border-gold-400 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] outline outline-1 outline-offset-8 outline-gold-500/40 md:ml-auto md:mr-0 md:w-[78%]">
              <Image
                src="/images/kaaba.jpg"
                alt="The Holy Kaaba at Masjid al-Haram, Makkah"
                fill
                priority
                sizes="(min-width: 1024px) 400px, (min-width: 768px) 78vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-[-1.5rem] left-0 hidden aspect-[3/4] w-[42%] overflow-hidden arch border-[5px] border-white shadow-2xl md:block">
              <Image
                src="/images/masjid-nabawi.jpg"
                alt="Masjid an-Nabawi, the Prophet's Mosque in Madinah"
                fill
                sizes="220px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section aria-label="Government approval" className="border-b border-line bg-mint-50">
        <div className="container-x flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-luxe text-gold-400 ring-1 ring-gold-500/40">
              <ShieldCheck className="size-6" />
            </span>
            <p className="text-[15px] leading-relaxed text-ink">
              Eligible Hajj Group Organiser for Haj 2027, approved by the Ministry of Minority Affairs, Govt. of India.{" "}
              <strong className="text-green-900">Reg. No. {site.registration.full}.</strong> GSTIN {site.gstin}. Office on
              Cunningham Road, Bengaluru.
            </p>
          </div>
          {hasCertificate && (
            <a
              href={site.certificate}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-green-700 px-4 text-sm font-semibold text-green-700 hover:bg-green-700 hover:text-white"
            >
              <FileCheck2 className="size-4" /> View our Haj 2027 certificate
            </a>
          )}
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-16 lg:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Alhamdulillah"
              title={
                <>
                  A Hajj worthy of a <em>lifetime&apos;s</em> intention
                </>
              }
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted lg:text-[17px]">
              <p>
                Hajj is the journey you have prayed for all your life. Our work is to let you perform it with a calm heart:
                close to the Haram, rested between rituals, and guided at every step.
              </p>
              <p>
                Since 2006 we have taken Hujjaj from Bangalore to Makkah and Madinah. Alhamdulillah, J.S. Tours &amp; Travels
                has been selected as an Eligible Hajj Group Organiser for Haj 2027 by the Ministry of Minority Affairs, Govt.
                of India.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex min-h-11 items-center rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
              >
                About us
              </Link>
              <WhatsAppButton />
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border-[3px] border-green-600/60 p-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/hgo-hajj-2027-announcement.jpg"
                alt="J.S. Tours & Travels selected as Eligible Hajj Group Organiser for Haj 2027 by the Ministry of Minority Affairs, Govt. of India"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHY J.S. TOURS */}
      <section className="relative overflow-hidden bg-ivory py-16 lg:py-28">
        <EightPointStar className="pointer-events-none absolute -right-24 top-10 size-80 text-gold-500/[0.07]" />
        <div className="container-x relative">
          <SectionHeading
            eyebrow="Why J.S. Tours"
            title={
              <>
                Close to the Haram, <em>cared for</em> at every step
              </>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-line bg-white p-6">
                <Icon className="size-7 text-green-700" />
                <h3 className="mt-4 text-lg font-bold leading-snug text-green-900">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="scroll-mt-24 py-16 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Hajj 2027 · Departure 10 May"
            title={
              <>
                Hajj 2027 packages and <em>prices</em>
              </>
            }
            intro="All packages depart Bengaluru on 10 May 2027 on Saudi Airlines, with VIP 'A' category tents in Mina Zone 1. Prices are per person, plus 5% GST and 2% TCS."
          />
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((p) => (
              <PackageCard key={p.slug} pkg={p} />
            ))}
          </div>
          <div className="mt-14">
            <h3 className="mb-5 text-2xl font-bold text-green-900">Compare the three packages</h3>
            <PriceTable />
          </div>
        </div>
      </section>

      {/* CONCERNS */}
      <section className="bg-mint-50 py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading
            title={
              <>
                Your concerns, <em>answered</em>
              </>
            }
          />
          <dl className="mt-10 grid gap-4 md:grid-cols-2">
            {concerns.map((c) => (
              <div key={c.q} className="rounded-2xl border border-line bg-white p-6">
                <dt className="text-lg font-bold text-green-900">{c.q}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted">
                  {c.a}
                  {c.certificate && hasCertificate && (
                    <>
                      {" "}
                      <a href={site.certificate} className="font-semibold text-green-700 underline underline-offset-2">
                        View the certificate.
                      </a>
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* WHERE YOU STAY */}
      <section id="hotels" className="relative scroll-mt-24 overflow-hidden bg-luxe py-16 text-white lg:py-28">
        <div className="container-x">
          <SectionHeading
            tone="dark"
            title={
              <>
                Where you <em>stay</em>
              </>
            }
          />
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {[hotels.fairmont, hotels.biltmore].map((h) => (
              <article key={h.id} className="overflow-hidden rounded-2xl bg-green-950/40 ring-1 ring-gold-500/25">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={h.image} alt={`${h.city}: near ${h.name}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-gold-metal px-3 py-1 text-sm font-bold">{h.city}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{h.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/80">{stays.find((s) => s.id === h.id)?.text}</p>
                </div>
              </article>
            ))}
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {stays.slice(2).map((s) => (
              <li key={s.id} className="rounded-xl bg-white/5 p-5 ring-1 ring-white/10">
                <p className="font-bold text-gold-200">{hotels[s.id].name}</p>
                <p className="mt-1 text-[15px] text-white/80">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 DAYS OF HAJJ */}
      <section className="py-16 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="14 to 18 May 2027 (expected, subject to moon sighting)"
              title={
                <>
                  The <em>5 days of Hajj</em>
                </>
              }
              intro="From the tents of Mina to the plains of Arafat, our group leader stays with you through every rite."
            />
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-gold-400 bg-gold-200/30 p-5">
              <Tent className="size-10 shrink-0 text-gold-600" />
              <p className="text-[15px] font-semibold text-green-900">VIP &apos;A&apos; category tents in Mina Zone 1 on every package.</p>
            </div>
          </div>
          <ol className="grid gap-5 sm:grid-cols-2">
            {hajjDays.map((d, i) => (
              <li key={d.day} className="relative rounded-2xl border border-line bg-white p-6 shadow-card">
                <span className="absolute right-5 top-5 text-4xl font-bold text-mint-100">0{i + 1}</span>
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gold-600">{d.day}</p>
                <h3 className="mt-2 text-lg font-bold text-green-800">{d.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* INCLUDED / NOT INCLUDED */}
      <section className="bg-mint-50 py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading
            title={
              <>
                What&apos;s <em>included</em>
              </>
            }
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 shadow-card">
              <h3 className="text-lg font-bold text-green-900">Included</h3>
              <ul className="mt-4 space-y-3">
                {included.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
                    <Check className="mt-1 size-4 shrink-0 text-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-card">
              <h3 className="text-lg font-bold text-green-900">Not included</h3>
              <ul className="mt-4 space-y-3">
                {notIncluded.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
                    <X className="mt-1 size-4 shrink-0 text-muted" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WHO TRAVELS WITH YOU */}
      <section className="py-16 lg:py-24">
        <div className="container-x grid items-center gap-8 lg:grid-cols-[auto_1fr]">
          <span className="flex size-20 items-center justify-center rounded-full bg-luxe text-gold-400 ring-1 ring-gold-500/40">
            <BadgeCheck className="size-10" />
          </span>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-ink">
              Who <span className="text-green-700">travels with you</span>
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted lg:text-[17px]">
              Your group leader is Abdur Rahman, a partner at J.S. Tours with over 20 years of Hajj experience. A doctor
              travels with the group. About a month before departure, we hold a pre-Hajj meeting in Bangalore where a scholar
              explains every ritual, followed by lunch.
            </p>
          </div>
        </div>
      </section>

      {/* HOW TO BOOK */}
      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow={`Last date to book: ${site.bookBy}`}
            title={
              <>
                How to <em>book</em>
              </>
            }
          />
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {bookingSteps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-white p-6">
                <span className="flex size-10 items-center justify-center rounded-full bg-green-700 font-bold text-gold-200">{i + 1}</span>
                <h3 className="mt-4 font-bold text-green-900">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[15px] text-muted">
            Bank details are shared only on a verified call from our office numbers. Read our{" "}
            <Link href="/refund-policy" className="font-semibold text-green-700 underline underline-offset-2">
              cancellation and refund policy
            </Link>
            .
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton />
            <CallButton />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading
              eyebrow="Questions"
              title={
                <>
                  Hajj 2027 <em>FAQs</em>
                </>
              }
            />
            <Link href="/faq" className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-green-700 hover:underline">
              All FAQs <ArrowRight className="size-4" />
            </Link>
          </div>
          <Faq items={homeFaqs} withSchema={false} />
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Hajj 2027 packages from Bangalore",
          itemListElement: packages.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${site.url}/hajj-packages-2027/${p.slug}`,
            name: p.name,
          })),
        }}
      />
    </>
  );
}
