import type { Metadata } from "next";
import { Fragment } from "react";
import { JsonLd } from "@/components/json-ld";
import { GuideForm } from "@/components/lead-forms";
import { PageHero } from "@/components/page-hero";
import { SiteImage } from "@/components/site-image";
import { guide, guideDays, type GuideStep, type Mark } from "@/lib/hajj-guide";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Hajj Guide Day by Day: Rites of Hajj al-Tamattu' | J.S. Tours" },
  description:
    "Free Hajj guide: every rite from 8 to 12 Dhul Hijjah with Fard and Wajib acts marked. Hanafi method, expected 14 to 18 May 2027. Free PDF.",
  alternates: { canonical: "/hajj-guide/day-by-day" },
  openGraph: { type: "article", url: "/hajj-guide/day-by-day", title: "Your Hajj, day by day", images: ["/opengraph-image"] },
};

function Marker({ mark }: { mark: Mark }) {
  return mark === "fard" ? (
    <span className="font-bold text-gold-600" title="Fard">
      <span aria-hidden="true">★</span>
      <span className="sr-only">Fard: </span>
    </span>
  ) : (
    <span className="font-bold text-green-700" title="Wajib">
      <span aria-hidden="true">◆</span>
      <span className="sr-only">Wajib: </span>
    </span>
  );
}

function StepText({ step }: { step: GuideStep }) {
  if (!step.mark2) return <>{step.text}</>;
  const [before, after] = step.text.split(step.mark2.at);
  return (
    <>
      {before}
      <Marker mark={step.mark2.mark} /> {step.mark2.at}
      {after}
    </>
  );
}

function Steps({ steps, ordered = false }: { steps: GuideStep[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <List className={`space-y-3 print:space-y-1 ${ordered ? "mt-3 list-decimal pl-6 marker:font-bold marker:text-green-800" : ""}`}>
      {steps.map((s) => (
        <li key={s.text} className={`text-base leading-relaxed text-ink lg:text-[17px] print:text-[11pt] ${ordered ? "" : "flex gap-3"}`}>
          {!ordered && <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />}
          <span>
            {s.mark && (
              <>
                <Marker mark={s.mark} />{" "}
              </>
            )}
            <StepText step={s} />
            {s.substeps && <Steps steps={s.substeps} ordered />}
          </span>
        </li>
      ))}
    </List>
  );
}

function Key() {
  return (
    <dl className="grid gap-3 rounded-2xl border border-gold-400 bg-gold-200/25 p-5 sm:grid-cols-2 print:break-inside-avoid">
      {guide.key.map((k) => (
        <div key={k.mark} className="flex gap-3 text-[15px] leading-relaxed">
          <dt className="shrink-0 font-bold text-green-900">
            <Marker mark={k.mark} /> {k.label}:
          </dt>
          <dd className="text-muted">{k.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function HajjGuidePage() {
  return (
    <>
      <div className="print:hidden">
        <PageHero
          crumbs={[{ name: "Hajj guide, day by day", href: "/hajj-guide/day-by-day" }]}
          eyebrow="Free guide · Hanafi method"
          title={guide.title}
          intro="Hajj al-Tamattu' is performed over five days, from 8 to 12 Dhul Hijjah: expected 14 to 18 May 2027, subject to moon sighting. Here is every rite in order, with the Fard (★) and Wajib (◆) acts marked."
        >
          <a
            href="#get-the-guide"
            className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-gold-metal px-6 py-3.5 text-[15px] font-semibold"
          >
            Get the free PDF
          </a>
        </PageHero>
      </div>

      {/* Print-only cover for the PDF */}
      <header className="hidden print:block">
        <p className="text-[10pt] font-semibold uppercase tracking-[0.08em] text-gold-600">
          {site.name} · Govt. approved HGO for Haj 2027 · Reg. No. {site.registration.short}
        </p>
        <p className="mt-2 text-[22pt] font-bold leading-tight text-green-900">{guide.title}</p>
        <p className="mt-2 text-[11pt] text-muted">8 to 12 Dhul Hijjah · expected 14 to 18 May 2027, subject to moon sighting</p>
        <div className="gold-hairline mt-4" />
      </header>

      <article className="container-x max-w-3xl space-y-10 py-12 lg:py-16 print:max-w-none print:space-y-6 print:px-0 print:py-6">
        <Key />

        <section aria-labelledby="talbiyah" className="rounded-2xl bg-luxe p-6 text-white print:break-inside-avoid">
          <h2 id="talbiyah" className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gold-400">
            Talbiyah
          </h2>
          <p lang="ar" dir="rtl" className="mt-3 font-arabic text-2xl text-gold-200">
            لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ
          </p>
          <p className="mt-2 text-lg leading-relaxed">{guide.talbiyah}</p>
          <h2 className="mt-6 text-[13px] font-semibold uppercase tracking-[0.08em] text-gold-400">Opening dua</h2>
          <p className="mt-2 text-lg leading-relaxed">
            {guide.openingDua.transliteration} <span className="text-white/70">({guide.openingDua.reference})</span>
          </p>
          <p className="mt-2 text-white/80">{guide.openingDua.meaning}</p>
        </section>

        {guideDays.map((d) => (
          <Fragment key={d.day}>
            <section aria-labelledby={`day-${d.day}`} className="print:break-inside-avoid-page">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gold-600">
                Day {d.day} · expected {d.expected}
              </p>
              <h2 id={`day-${d.day}`} className="mt-1 text-2xl font-bold text-green-900 sm:text-3xl print:text-[16pt]">
                Day {d.day}: {d.hijri}
                <span className="block text-lg font-semibold text-muted sm:text-xl print:text-[12pt]">{d.title}</span>
              </h2>
              {d.image && (
                <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-2xl shadow-card print:hidden">
                  <SiteImage name={d.image} sizes="(min-width: 768px) 720px, 100vw" />
                </div>
              )}
              <div className="mt-5 print:mt-2">
                <Steps steps={d.steps} />
              </div>
              {d.note && (
                <p className="mt-5 rounded-xl border border-line bg-mint-50 p-4 print:mt-3 print:p-3 text-[15px] leading-relaxed text-muted">
                  <strong className="text-green-900">Note:</strong> {d.note}
                </p>
              )}
            </section>
          </Fragment>
        ))}

        <div className="print:hidden">
          <Key />
        </div>
        <p className="text-[15px] italic leading-relaxed text-muted">{guide.footerNote}</p>

        {/* Print-only contact footer */}
        <footer className="hidden border-t border-line pt-3 text-[9pt] text-muted print:block">
          {site.name} · {site.phone.label} (call and WhatsApp) · {site.url.replace("https://", "")} · Cunningham Road, Bengaluru
        </footer>
      </article>

      <section id="get-the-guide" className="scroll-mt-24 bg-luxe py-14 text-white lg:py-20 print:hidden">
        <div className="container-x max-w-3xl">
          <h2 className="text-3xl font-bold">
            Get this guide as a <span className="text-gold-gradient">PDF</span>
          </h2>
          <p className="mt-3 text-lg text-white/80">
            A printable A4 guide to carry on Hajj. Enter your name and WhatsApp number to get it.
          </p>
          <div className="mt-8">
            <GuideForm tone="dark" />
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description:
            "Every rite of Hajj al-Tamattu' from 8 to 12 Dhul Hijjah, with the Fard and Wajib acts marked, following the Hanafi method.",
          url: `${site.url}/hajj-guide/day-by-day`,
          inLanguage: "en-IN",
          datePublished: "2026-12-03",
          dateModified: "2026-12-03",
          author: { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
          about: [{ "@type": "Thing", name: "Hajj" }, { "@type": "Thing", name: "Hajj al-Tamattu'" }],
          hasPart: guideDays.map((d) => ({
            "@type": "WebPageElement",
            name: `Day ${d.day}: ${d.hijri}`,
            url: `${site.url}/hajj-guide/day-by-day#day-${d.day}`,
          })),
        }}
      />
    </>
  );
}
