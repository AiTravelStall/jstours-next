import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  Check,
  Droplet,
  FileText,
  HandHeart,
  Landmark,
  Phone,
  Plane,
  ShieldCheck,
  Shirt,
  Tent,
  Users,
  Utensils,
} from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { EightPointStar, GoldDivider, StarPattern } from "@/components/ornaments";
import { PackageCard } from "@/components/package-card";
import { QuoteButton } from "@/components/quote";
import { SectionHeading } from "@/components/section-heading";
import { faqs } from "@/lib/faqs";
import { hotels, inclusions, packages } from "@/lib/packages";
import { site } from "@/lib/site";

const stats = [
  { value: "10+", label: "Years of Hajj Service" },
  { value: "HGO", label: "Govt. of India Approved" },
  { value: "5★", label: "Fairmont & Biltmore" },
  { value: "Zone 1", label: "VIP 'A' Category Tents" },
];

const advantages = [
  {
    icon: Building2,
    title: "Closest Five-Star Hotels",
    text: "Hotel Fairmont in the Makkah Clock Tower overlooking the Haram, and Hotel Biltmore (Ex. Oberoi) beside Masjid an-Nabawi.",
  },
  {
    icon: Tent,
    title: "VIP Tents 'A' Category Zone 1",
    text: "Spend the 5 days of Hajj in Mina's premium Zone 1 VIP tents, with an optional Kidana upgrade.",
  },
  {
    icon: ShieldCheck,
    title: "Govt. Approved HGO",
    text: "Selected as an Eligible Hajj Group Organiser for Hajj 2027 by the Ministry of Minority Affairs, Govt of India.",
  },
  {
    icon: BookOpen,
    title: "Scholar Guidance",
    text: "Ziyarat of the holy places in Makkah & Madinah by A/C coach with scholar guidance at every step.",
  },
  {
    icon: Users,
    title: "Group Leader Throughout",
    text: "Our Group Leader accompanies the Hajis for the entire journey, from Bangalore and back.",
  },
  {
    icon: HandHeart,
    title: "Every Comfort Handled",
    text: "International-standard buffet throughout, unlimited laundry, 5 litres of Zamzam and a Haj travel kit for each Haji.",
  },
];

const hajjDays = [
  { day: "8 Dhul Hijjah", title: "Yawm at-Tarwiyah", text: "Ihram and proceed to Mina. Rest in VIP 'A' Category Zone 1 tents." },
  { day: "9 Dhul Hijjah", title: "Day of Arafah", text: "Wuquf at Arafat, the heart of Hajj, then night under the sky at Muzdalifah." },
  { day: "10 Dhul Hijjah", title: "Eid al-Adha", text: "Rami of Jamarat al-Aqabah, Qurbani, Halq and Tawaf al-Ifadah." },
  { day: "11–12 Dhul Hijjah", title: "Days of Tashreeq", text: "Rami of the three Jamarat while staying in Mina, then return to Makkah." },
];

const steps = [
  { icon: FileText, title: "Request a Quotation", text: "Share your name, email and phone. We email the package details instantly." },
  { icon: Phone, title: "Personal Consultation", text: "Our team calls you to choose the right package and 2, 3 or 4 sharing." },
  { icon: BadgeCheck, title: "Submit Documents", text: "Original passport, 3 photos (white background), PAN copy and the advance amount." },
  { icon: Plane, title: "Fly on 10th May 2027", text: "Full payment one month prior. We take care of everything from here." },
];

const inclusionIcons = [Landmark, Plane, Building2, Utensils, Shirt, BookOpen, Users, Droplet, BadgeCheck, Tent];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-luxe text-white">
        <StarPattern id="hero-pattern" className="pointer-events-none absolute inset-0 text-gold-400/[0.08]" />
        <EightPointStar className="pointer-events-none absolute -bottom-40 -left-40 size-[28rem] text-white/[0.05]" />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.25fr_1fr] lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Hajj 2027 · 1448 AH · Bookings Open
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.12] tracking-tight text-balance sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
              Perform Your Hajj in <span className="text-gold-gradient">Five-Star Comfort</span>, Steps from the Haramain
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Bangalore&apos;s premium Hajj Group Organiser for more than a decade. Hotel Fairmont Makkah, Hotel Biltmore (Ex.
              Oberoi) Madinah and VIP Tents &apos;A&apos; Category Zone 1, with Saudi Airlines from 10th May 2027.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/hajj-packages-2027"
                className="inline-flex items-center gap-2 rounded-lg bg-gold-metal px-6 py-3.5 text-sm font-semibold transition hover:brightness-105"
              >
                Explore Packages <ArrowRight className="size-4" />
              </Link>
              <QuoteButton variant="outline-light" className="px-6 py-3.5">
                Request Quotation
              </QuoteButton>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-y-6 sm:grid-cols-4 sm:divide-x sm:divide-white/20">
              {stats.map((s) => (
                <div key={s.label} className="sm:px-5 sm:first:pl-0">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block text-2xl font-bold sm:text-3xl">{s.value}</span>
                    <span className="mt-1 block text-xs text-white/70">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <p
              lang="ar"
              dir="rtl"
              className="absolute -top-8 right-0 font-arabic text-3xl text-gold-400/90 sm:text-4xl"
            >
              لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ
            </p>
            <div className="relative ml-auto aspect-[4/5] w-[78%] overflow-hidden arch border-[3px] border-gold-400 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] outline outline-1 outline-offset-8 outline-gold-500/40">
              <Image
                src="/images/kaaba.jpg"
                alt="The Holy Kaaba at Masjid al-Haram, Makkah"
                fill
                priority
                sizes="(min-width: 1024px) 400px, 78vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -left-2 bottom-[-1.5rem] aspect-[3/4] w-[42%] overflow-hidden arch border-[5px] border-white shadow-2xl sm:left-0">
              <Image
                src="/images/masjid-nabawi.jpg"
                alt="Masjid an-Nabawi, the Prophet's Mosque in Madinah"
                fill
                sizes="(min-width: 1024px) 220px, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* APPROVAL STRIP */}
      <section aria-label="Approvals and partners" className="border-b border-line bg-mint-50">
        <div className="container-x flex flex-col items-center justify-between gap-5 py-7 md:flex-row">
          <div className="flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-luxe text-gold-400 ring-1 ring-gold-500/40">
              <ShieldCheck className="size-6" />
            </span>
            <p className="text-sm leading-snug">
              <span className="block font-bold text-green-800">Eligible Hajj Group Organiser (HGO) for Hajj 2027</span>
              <span className="text-muted">Approved by Ministry of Minority Affairs, Govt of India</span>
            </p>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-semibold tracking-wide text-green-800/80">
            <li>Saudi Airlines</li>
            <li aria-hidden="true" className="text-gold-500">◆</li>
            <li>Fairmont Makkah</li>
            <li aria-hidden="true" className="text-gold-500">◆</li>
            <li>Biltmore (Ex. Oberoi)</li>
            <li aria-hidden="true" className="text-gold-500">◆</li>
            <li>VIP Tents Zone 1</li>
          </ul>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Alhamdulillah · Since more than a decade"
              title={
                <>
                  A Hajj Worthy of a <em>Lifetime&apos;s</em> Intention
                </>
              }
            />
            <div className="mt-6 space-y-4 leading-relaxed text-muted">
              <p>
                Hajj is the journey you have prayed for all your life. At J.S. Tours &amp; Travels, our only focus is that you
                perform it with complete peace of mind: close to the Haram, rested between rituals, and guided at every step.
              </p>
              <p>
                For more than ten years we have taken Hujjaj from Bangalore to the Haramain. With immense gratitude to Allah
                Subhanahu wa Ta&apos;ala, J.S. Tours &amp; Travels has been selected as an Eligible Hajj Group Organiser for Hajj
                2027, approved by the Ministry of Minority Affairs, Govt of India.
              </p>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {["Trusted & Reliable", "Experienced Haji Operator", "Committed for Best Haj Service"].map((t) => (
                <li key={t} className="flex items-center gap-2 text-sm font-semibold text-green-800">
                  <Check className="size-4 shrink-0 text-gold-600" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800">
                About Us
              </Link>
              <QuoteButton variant="outline">Request Quotation</QuoteButton>
            </div>
          </div>
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border-[3px] border-green-600/60 p-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="/images/hgo-hajj-2027-announcement.jpg"
                  alt="J.S. Tours & Travels selected as Eligible Hajj Group Organiser for Hajj 2027, approved by Ministry of Minority Affairs"
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="absolute -bottom-6 -left-4 rounded-xl bg-gold-metal px-5 py-4 shadow-xl sm:-left-8">
              <p className="text-3xl font-bold leading-none">10+</p>
              <p className="mt-1 text-xs font-semibold">Years serving Hujjaj</p>
            </div>
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="relative overflow-hidden bg-ivory py-20 lg:py-28">
        <EightPointStar className="pointer-events-none absolute -right-24 top-10 size-80 text-gold-500/[0.07]" />
        <div className="container-x relative">
          <SectionHeading
            eyebrow="Why J.S. Tours"
            title={
              <>
                <em>Premium</em> by Design, <em>Devoted</em> in Service
              </>
            }
            intro="Everything about our Hajj is chosen to keep you close to the Haram and free to focus on your Ibadah."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-line bg-white p-6 transition hover:border-green-600/40 hover:shadow-card">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="rounded-md bg-mint-100 px-3 py-2 text-[15px] font-bold leading-snug text-green-900">{title}</h3>
                  <Icon className="size-6 shrink-0 text-green-700" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="py-20 lg:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Hajj 2027 · Departure 10th May"
              title={
                <>
                  <em>Exclusive</em> Hajj Packages
                </>
              }
              intro="Three carefully composed journeys, all with Saudi Airlines and VIP Tents 'A' Category Zone 1. Request a quotation for personalised pricing in 2, 3 or 4 sharing."
            />
            <Link href="/hajj-packages-2027" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-green-700 hover:underline">
              Compare all packages <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((p) => (
              <PackageCard key={p.slug} pkg={p} />
            ))}
          </div>
        </div>
      </section>

      {/* HOTELS */}
      <section id="hotels" className="relative scroll-mt-28 overflow-hidden bg-luxe py-20 text-white lg:py-28">
        <div className="container-x">
          <SectionHeading
            tone="dark"
            align="center"
            eyebrow="Where You Stay"
            title={
              <>
                Steps from the <em>Haramain</em>
              </>
            }
            intro="Proximity is the greatest luxury on Hajj. Fewer steps to the Haram means more strength for Ibadah, especially for elders."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {[hotels.fairmont, hotels.biltmore].map((h) => (
              <article key={h.id} className="group overflow-hidden rounded-2xl bg-green-950/40 ring-1 ring-gold-500/25 backdrop-blur">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={h.image} alt={`${h.name}, ${h.city}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-gold-metal px-3 py-1 text-xs font-bold">{h.city}</span>
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-bold">{h.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">{h.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5 DAYS OF HAJJ */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="14 May to 18 May 2027"
              title={
                <>
                  The <em>5 Days of Hajj</em>, in VIP Comfort
                </>
              }
              intro="From the tents of Mina to the plains of Arafat, our Group Leader and scholars stay with you through every rite, so each step is performed correctly and with presence of heart."
            />
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-gold-400 bg-gold-200/30 p-5">
              <Tent className="size-10 shrink-0 text-gold-600" />
              <p className="text-sm">
                <strong className="block text-green-900">VIP Tents &apos;A&apos; Category Zone 1</strong>
                <span className="text-muted">Included in every package. Kidana and a private GMC available on request.</span>
              </p>
            </div>
          </div>
          <ol className="grid gap-5 sm:grid-cols-2">
            {hajjDays.map((d, i) => (
              <li key={d.day} className="relative rounded-2xl border border-line bg-white p-6 shadow-card">
                <span className="absolute right-5 top-5 text-4xl font-bold text-mint-100">0{i + 1}</span>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">{d.day}</p>
                <h3 className="mt-2 text-lg font-bold text-green-800">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* INCLUSIONS */}
      <section className="bg-mint-50 py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Package Includes"
            title={
              <>
                Thoughtfully <em>All-Inclusive</em>
              </>
            }
          />
          <GoldDivider className="mt-6 justify-center" />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {inclusions.map((item, i) => {
              const Icon = inclusionIcons[i] ?? Check;
              const [head, rest] = item.includes(":") ? item.split(/:\s*/, 2) : [item, ""];
              return (
                <li key={item} className="rounded-xl bg-white p-5 text-center shadow-card">
                  <Icon className="mx-auto size-6 text-green-700" />
                  <p className="mt-3 text-sm font-semibold text-green-900">{head}</p>
                  {rest && <p className="mt-1 text-xs leading-relaxed text-muted">{rest}</p>}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* HOW TO BOOK */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Simple & Transparent"
            title={
              <>
                How to <em>Book</em> Your Hajj
              </>
            }
          />
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="text-center">
                <span className="relative mx-auto flex size-16 items-center justify-center rounded-full bg-green-700 text-gold-400">
                  <Icon className="size-7" />
                  <span className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full bg-gold-500 text-xs font-bold text-green-950">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-5 font-bold text-green-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading
              eyebrow="Questions"
              title={
                <>
                  Hajj 2027 <em>FAQs</em>
                </>
              }
              intro="Answers to what Hujjaj ask us most. For anything else, our team is a call away."
            />
            <Link href="/faq" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 hover:underline">
              View all FAQs <ArrowRight className="size-4" />
            </Link>
          </div>
          <Faq items={faqs.slice(0, 6)} />
        </div>
      </section>

      {/* CTA */}
      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Hajj 2027 Packages from Bangalore",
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
