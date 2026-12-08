import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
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
import { HotelPhoto } from "@/components/hotel-photo";
import { GuideForm } from "@/components/lead-forms";
import { JsonLd } from "@/components/json-ld";
import { EightPointStar, StarPattern } from "@/components/ornaments";
import { PackageCard } from "@/components/package-card";
import { PriceTable } from "@/components/price-table";
import { SectionHeading } from "@/components/section-heading";
import { SiteImage } from "@/components/site-image";
import { GroupPhotos, Testimonials } from "@/components/testimonials";
import { hasCertificate } from "@/lib/certificate";
import { homeFaqs } from "@/lib/faqs";
import {
  bookingSteps,
  fromPrice,
  hotels,
  included,
  includedShort,
  notIncluded,
  notIncludedShort,
  packages,
} from "@/lib/packages";
import { inr, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Hajj Packages 2027 from Bangalore | J.S. Tours & Travels" },
  description: site.description,
  alternates: { canonical: "/" },
};

const stats = [
  { value: "Since 2006", label: "Serving Hujjaj" },
  { value: "Govt. approved HGO", label: `Reg. No. ${site.registration.short}` },
  { value: "Fairmont & Biltmore (Ex-Oberoi)", label: "Makkah and Madinah" },
  { value: "VIP 'A' tents", label: "Mina Zone 1" },
];

const reasons = [
  {
    icon: Building2,
    title: "Fairmont Makkah and Biltmore (Ex-Oberoi) Madinah.",
    text: "Hotel Fairmont sits in the Makkah Clock Tower, facing Masjid al-Haram. Hotel Biltmore (Ex-Oberoi) stands beside Masjid an-Nabawi.",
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

const concerns: { q: string; a: string; certificate?: boolean; guide?: boolean }[] = [
  {
    q: "Is this operator genuine?",
    a: `Govt. approved HGO for Haj 2027, Reg. No. ${site.registration.short}. Serving Hujjaj from our Cunningham Road office since 2006.`,
    certificate: true,
  },
  {
    q: "My parents struggle to walk far",
    a: "A doctor travels with the group. Rooms near the lift on request. The Fairmont faces the Haram, and the Biltmore (Ex-Oberoi) stands beside Masjid an-Nabawi.",
  },
  {
    q: "Will there be hidden costs?",
    a: "Every price, extra and exclusion is listed on this page. GST 5% and TCS 2% are the only additions to the package price.",
  },
  {
    q: "We don't know the rituals well",
    a: "A scholar takes you through every ritual at our pre-Hajj meeting in Bangalore, and our group leader guides you on the ground.",
    guide: true,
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
            {/* Phones get the two-line version so the main button stays in the first screen (design fix P3). */}
            <p className="mt-4 text-base leading-relaxed text-white/85 md:hidden">
              13, 20 and 30-day packages, VIP Zone 1 tents.{" "}
              <strong className="text-white">From {inr(fromPrice)} per person</strong> + GST and TCS.
            </p>
            <p className="mt-5 hidden max-w-xl text-lg leading-relaxed text-white/85 md:block">
              Three packages of 13, 20 and 30 days. Saudi Airlines direct from Bengaluru to Jeddah on 10 May 2027, VIP
              &apos;A&apos; category tents in Mina Zone 1, and a group leader with over 20 years of Hajj experience.{" "}
              <strong className="text-white">From {inr(fromPrice)} per person</strong>, plus 5% GST and 2% TCS.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-7">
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

          <div className="relative mx-auto w-full max-w-[17rem] md:max-w-md lg:max-w-none">
            {/* Same width and alignment as the Kaaba arch, so the Talbiyah is centred over it at every size.
                Generous line height keeps every diacritic clear. */}
            <p
              lang="ar"
              dir="rtl"
              className="mb-9 w-full text-center font-arabic text-3xl leading-[1.8] text-gold-400/90 sm:text-4xl md:ml-auto md:mr-0 md:w-[78%]"
            >
              لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ
            </p>
            <div className="relative mx-auto aspect-[4/5] w-full overflow-hidden arch border-[3px] border-gold-400 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] outline outline-1 outline-offset-8 outline-gold-500/40 md:ml-auto md:mr-0 md:w-[78%]">
              <SiteImage name="kaabaPortrait" preload sizes="(min-width: 1024px) 400px, (min-width: 768px) 78vw, 272px" />
            </div>
            <div className="absolute bottom-[-1.5rem] left-0 hidden aspect-[3/4] w-[42%] overflow-hidden arch border-[5px] border-white shadow-2xl md:block">
              <SiteImage name="greenDomePortrait" sizes="220px" />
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
      <section className="py-14 lg:py-28">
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
          {/* The announcement artwork has its own frame, so it is shown whole, without a second border. */}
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

      {/* WHY J.S. TOURS */}
      <section className="relative overflow-hidden bg-ivory py-14 lg:py-28">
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
          <div className="mt-8 grid divide-y divide-line sm:mt-10 sm:grid-cols-2 sm:gap-5 sm:divide-y-0 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4 py-4 sm:block sm:rounded-2xl sm:border sm:border-line sm:bg-white sm:p-6">
                <Icon className="mt-0.5 size-6 shrink-0 text-green-700 sm:size-7" />
                <div>
                  <h3 className="font-bold leading-snug text-green-900 sm:mt-4 sm:text-lg">{title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted sm:mt-2">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="scroll-mt-24 py-14 lg:py-28">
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
          {/* Phones: a swipeable row of cards; tablets and up: a grid. */}
          <div className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-10 md:grid md:snap-none md:grid-cols-2 md:gap-7 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
            {packages.map((p) => (
              <div key={p.slug} className="w-[85%] shrink-0 snap-center md:contents">
                <PackageCard pkg={p} />
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-sm text-muted md:hidden">Swipe to see all three packages</p>
          <div className="mt-10 md:mt-14">
            <h3 className="mb-5 text-2xl font-bold text-green-900">
              <span className="md:hidden">Prices per person</span>
              <span className="hidden md:inline">Compare the three packages</span>
            </h3>
            <PriceTable compactOnMobile />
          </div>
        </div>
      </section>

      {/* CONCERNS */}
      <section className="bg-mint-50 py-14 lg:py-24">
        <div className="container-x">
          <SectionHeading
            title={
              <>
                Your concerns, <em>answered</em>
              </>
            }
          />
          <div className="mt-8 grid items-start gap-3 md:mt-10 md:grid-cols-2 md:gap-4">
            {concerns.map((c) => (
              <details key={c.q} className="group rounded-2xl border border-line bg-white px-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-bold text-green-900 md:text-lg">
                  {c.q}
                  <ChevronDown className="size-5 shrink-0 text-gold-600 transition group-open:rotate-180" />
                </summary>
                <p className="pb-5 text-[15px] leading-relaxed text-muted">
                  {c.a}
                  {c.certificate && hasCertificate && (
                    <>
                      {" "}
                      <a href={site.certificate} className="font-semibold text-green-700 underline underline-offset-2">
                        View the certificate.
                      </a>
                    </>
                  )}
                  {c.guide && (
                    <>
                      {" "}
                      <Link href="/hajj-guide/day-by-day" className="font-semibold text-green-700 underline underline-offset-2">
                        Read the free day-by-day guide.
                      </Link>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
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
          <div className="mt-10 hidden gap-8 md:grid md:grid-cols-2">
            {[hotels.fairmont, hotels.biltmore].map((h) => (
              <article key={h.id} className="overflow-hidden rounded-2xl bg-green-950/40 ring-1 ring-gold-500/25">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <HotelPhoto hotel={h} sizes="(min-width: 768px) 50vw, 100vw" />
                  <span className="pill pill-gold absolute left-4 top-4">{h.city}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{h.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/80">{stays.find((s) => s.id === h.id)?.text}</p>
                </div>
              </article>
            ))}
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 md:mt-8 md:gap-4">
            {stays.map((s, i) => (
              <li key={s.id} className={`rounded-xl bg-white/5 p-4 ring-1 ring-white/10 md:p-5 ${i < 2 ? "md:hidden" : ""}`}>
                <p className="font-bold leading-snug text-gold-200">{hotels[s.id].name}</p>
                <p className="mt-1 text-sm text-white/80 md:text-[15px]">{s.text}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/hotels"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-lg bg-gold-metal px-6 py-3 text-[15px] font-semibold"
          >
            See all hotels <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* 5 DAYS OF HAJJ */}
      <section className="py-14 lg:py-28">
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
            <div className="relative mt-8 hidden aspect-[16/9] overflow-hidden rounded-2xl shadow-card md:block">
              <SiteImage name="minaTents" sizes="(min-width: 1024px) 520px, 100vw" />
            </div>
            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-gold-400 bg-gold-200/30 p-4 sm:p-5">
              <Tent className="size-10 shrink-0 text-gold-600" />
              <p className="text-[15px] font-semibold text-green-900">VIP &apos;A&apos; category tents in Mina Zone 1 on every package.</p>
            </div>
          </div>
          <ol className="grid gap-5 sm:grid-cols-2">
            {hajjDays.map((d, i) => (
              <li key={d.day} className="relative border-l-2 border-gold-400 py-1 pl-4 sm:rounded-2xl sm:border sm:border-line sm:bg-white sm:p-6 sm:shadow-card">
                <span className="absolute right-5 top-5 hidden text-4xl font-bold text-mint-100 sm:block">0{i + 1}</span>
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gold-600">{d.day}</p>
                <h3 className="mt-1 text-lg font-bold text-green-800 sm:mt-2">{d.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted sm:mt-2">{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* INCLUDED / NOT INCLUDED */}
      <section className="bg-mint-50 py-14 lg:py-24">
        <div className="container-x">
          <SectionHeading
            title={
              <>
                What&apos;s <em>included</em>
              </>
            }
          />
          <div className="mt-8 grid gap-5 md:mt-10 lg:grid-cols-2 lg:gap-6">
            {[
              { title: "Included", items: included, short: includedShort, Icon: Check, tone: "text-green-600" },
              { title: "Not included", items: notIncluded, short: notIncludedShort, Icon: X, tone: "text-muted" },
            ].map(({ title, items, short, Icon, tone }) => (
              <div key={title} className="rounded-2xl bg-white p-5 shadow-card md:p-6">
                <h3 className="text-lg font-bold text-green-900">{title}</h3>
                <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 md:grid-cols-1 md:gap-y-3">
                  {items.map((item, i) => (
                    <li key={item} className="flex gap-2 text-sm leading-snug md:gap-3 md:text-[15px] md:leading-relaxed">
                      <Icon className={`mt-0.5 size-4 shrink-0 md:mt-1 ${tone}`} />
                      <span className="md:hidden">{short[i]}</span>
                      <span className="hidden md:inline">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted md:hidden">
            Full details on each{" "}
            <Link href="/hajj-packages-2027" className="font-semibold text-green-700 underline underline-offset-2">
              package page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* WHO TRAVELS WITH YOU */}
      <section className="py-14 lg:py-24">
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

      <Testimonials />
      <GroupPhotos />

      {/* HOW TO BOOK */}
      <section className="bg-ivory py-14 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow={`Last date to book: ${site.bookBy}`}
            title={
              <>
                How to <em>book</em>
              </>
            }
          />
          <ol className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-5 lg:grid-cols-5">
            {bookingSteps.map((s, i) => (
              <li key={s.title} className="flex gap-4 md:block md:rounded-2xl md:border md:border-line md:bg-white md:p-6">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-green-700 font-bold text-gold-200 md:size-10">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-green-900 md:mt-4">{s.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted md:mt-2">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[15px] text-muted">
            Bank details are shared only on a verified call from our office numbers. Read our{" "}
            <Link href="/refund-policy" className="font-semibold text-green-700 underline underline-offset-2">
              cancellation and refund policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="font-semibold text-green-700 underline underline-offset-2">
              booking terms
            </Link>
            .
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton />
            <CallButton />
          </div>
        </div>
      </section>

      {/* FREE GUIDE */}
      <section className="relative overflow-hidden bg-luxe py-14 text-white lg:py-24">
        <StarPattern id="guide-pattern" className="pointer-events-none absolute inset-0 text-gold-400/[0.06]" />
        <div className="container-x relative grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              tone="dark"
              eyebrow="Free guide"
              title={
                <>
                  Your Hajj, <em>day by day</em>
                </>
              }
              intro="A free guide to every ritual from 8 to 12 Dhul Hijjah, with the Fard and Wajib acts marked. Enter your name and WhatsApp number to get it."
            />
            <Link href="/hajj-guide/day-by-day" className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-gold-200 hover:underline">
              Read it online <ArrowRight className="size-4" />
            </Link>
          </div>
          <GuideForm tone="dark" />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 lg:py-28">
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
          <Faq items={homeFaqs} withSchema={false} openFirst={false} />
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
