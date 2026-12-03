import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Info, Plane, Tent, X } from "lucide-react";
import { TrackPackageView } from "@/components/analytics";
import { CallButton, WhatsAppButton, packageWhatsAppMessage } from "@/components/cta";
import { CtaBand } from "@/components/cta-band";
import { EnquiryButton } from "@/components/enquiry";
import { JsonLd } from "@/components/json-ld";
import { PackageCard } from "@/components/package-card";
import { PageHero } from "@/components/page-hero";
import { PackagePrices } from "@/components/price-table";
import { SectionHeading } from "@/components/section-heading";
import {
  aziziyaNote,
  bookingSteps,
  extrasFor,
  getPackage,
  hotels,
  included,
  notIncluded,
  packages,
  sharing,
  taxNote,
} from "@/lib/packages";
import { inr, site } from "@/lib/site";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hajj-packages-2027/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) return {};
  return {
    title: { absolute: pkg.seoTitle },
    description: pkg.seoDescription,
    alternates: { canonical: `/hajj-packages-2027/${pkg.slug}` },
    openGraph: {
      title: pkg.seoTitle,
      description: pkg.seoDescription,
      url: `/hajj-packages-2027/${pkg.slug}`,
      images: ["/opengraph-image"],
    },
  };
}

export default async function PackagePage({ params }: PageProps<"/hajj-packages-2027/[slug]">) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const stayHotels = [...new Set(pkg.itinerary.flatMap((s) => (s.hotel ? [s.hotel] : [])))].map((id) => hotels[id]);
  const others = packages.filter((p) => p.slug !== pkg.slug);
  const waMessage = packageWhatsAppMessage(pkg.name);

  return (
    <>
      <TrackPackageView slug={pkg.slug} name={pkg.name} />
      <PageHero
        crumbs={[
          { name: "Hajj Packages 2027", href: "/hajj-packages-2027" },
          { name: pkg.name, href: `/hajj-packages-2027/${pkg.slug}` },
        ]}
        eyebrow={`Hajj 2027 · ${pkg.duration} · ${pkg.dates}${pkg.recommended ? " · Recommended" : ""}`}
        title={pkg.h1}
        intro={pkg.summary}
      >
        <p className="mt-6 text-white/80">
          From <strong className="text-3xl font-bold text-gold-200">{inr(pkg.prices.quad)}</strong> per person (4 sharing),
          plus 5% GST and 2% TCS
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <WhatsAppButton message={waMessage} className="px-6 py-3.5" />
          <CallButton variant="outline-light" className="px-6 py-3.5" />
        </div>
      </PageHero>

      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1fr_360px] lg:py-20">
        <div className="min-w-0 space-y-14">
          {pkg.aziziya && (
            <p className="flex gap-3 rounded-xl border border-gold-400 bg-gold-200/30 p-5 text-[15px]">
              <Info className="mt-0.5 size-5 shrink-0 text-gold-600" />
              <span>
                <strong className="text-green-900">Aziziya rooms.</strong> {aziziyaNote}
              </span>
            </p>
          )}

          <section>
            <SectionHeading
              title={
                <>
                  Day-by-day <em>stay</em>
                </>
              }
            />
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
              <table className="w-full min-w-[520px] text-left text-[15px]">
                <caption className="sr-only">Where you stay on {pkg.name}</caption>
                <thead className="bg-mint-50 text-sm text-muted">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">Dates</th>
                    <th scope="col" className="px-5 py-3 font-semibold">City</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Hotel</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {pkg.itinerary.map((s) => (
                    <tr key={s.dates + s.stay} className={s.isHajj ? "bg-gold-200/25" : ""}>
                      <td className="whitespace-nowrap px-5 py-3.5 font-semibold text-green-900">{s.dates}</td>
                      <td className="px-5 py-3.5">{s.city}</td>
                      <td className="px-5 py-3.5">
                        {s.isHajj ? "5 days of Hajj: VIP 'A' Category tents, Zone 1" : s.stay}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <SectionHeading
              title={
                <>
                  <em>Prices</em> per person
                </>
              }
            />
            <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
              <table className="w-full text-left text-[15px]">
                <caption className="sr-only">{pkg.name} prices</caption>
                <tbody className="divide-y divide-line">
                  {sharing.map((s) => (
                    <tr key={s.key}>
                      <th scope="row" className="px-5 py-4 font-medium text-muted">
                        {s.label}, per person
                      </th>
                      <td className="px-5 py-4 text-right text-xl font-bold text-green-900">{inr(pkg.prices[s.key])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-muted">{taxNote}</p>
          </section>

          <section>
            <SectionHeading
              title={
                <>
                  <em>Extras</em> and prices
                </>
              }
            />
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {extrasFor(pkg).map((x) => (
                <li key={x.title} className="rounded-xl border border-line bg-white p-5">
                  <p className="font-bold text-green-900">{x.title}</p>
                  <p className="mt-1 font-semibold text-gold-600">{x.price}</p>
                  <p className="mt-1 text-[15px] text-muted">{x.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionHeading
              title={
                <>
                  Your <em>hotels</em>
                </>
              }
            />
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {stayHotels.map((h) => (
                <article key={h.id} className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
                  <div className="relative aspect-[16/10]">
                    <Image src={h.image} alt={`${h.city}, where ${h.name} is`} fill sizes="(min-width: 640px) 380px, 100vw" className="object-cover" />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-sm font-semibold text-green-800">
                      {h.city}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-green-900">{h.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{h.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-white p-6">
              <Tent className="size-7 text-green-700" />
              <h2 className="mt-3 text-lg font-bold text-green-900">Mina tents</h2>
              <p className="mt-1 text-[15px] text-muted">VIP &apos;A&apos; category, Zone 1, for the 5 days of Hajj.</p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <Plane className="size-7 text-green-700" />
              <h2 className="mt-3 text-lg font-bold text-green-900">Flights</h2>
              <p className="mt-1 text-[15px] text-muted">
                Saudi Airlines, Bengaluru (BLR) direct to Jeddah on 10 May. Return from Madinah or Jeddah. Airport transfers
                included.
              </p>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-green-900">Included</h2>
              <ul className="mt-4 space-y-3">
                {included.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
                    <Check className="mt-1 size-4 shrink-0 text-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-green-900">Not included</h2>
              <ul className="mt-4 space-y-3">
                {notIncluded.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
                    <X className="mt-1 size-4 shrink-0 text-muted" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <SectionHeading
              eyebrow={`Last date to book: ${site.bookBy}`}
              title={
                <>
                  How to <em>book</em>
                </>
              }
            />
            <ol className="mt-6 space-y-4">
              {bookingSteps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-green-700 font-bold text-gold-200">
                    {i + 1}
                  </span>
                  <p className="text-[15px] leading-relaxed">
                    <strong className="text-green-900">{s.title}.</strong> <span className="text-muted">{s.text}</span>
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[15px] text-muted">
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
          </section>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-32 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            <div className="bg-luxe px-6 py-5 text-white">
              <p className="text-xl font-bold">{pkg.name}</p>
              <p className="text-sm text-white/75">
                {pkg.duration} · {pkg.dates}
              </p>
            </div>
            <div className="p-6">
              <PackagePrices prices={pkg.prices} />
              <p className="mt-2 text-sm text-muted">Plus 5% GST and 2% TCS.</p>
              <WhatsAppButton message={waMessage} className="mt-5 w-full py-3.5" />
              <EnquiryButton packageSlug={pkg.slug} variant="outline" className="mt-3 w-full py-3.5">
                Send an enquiry
              </EnquiryButton>
              <a href={site.phone.href} className="mt-3 flex min-h-11 items-center justify-center text-[15px] font-semibold text-green-700 hover:underline">
                or call {site.phone.label}
              </a>
            </div>
          </div>
        </aside>
      </div>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading
            title={
              <>
                The other <em>Hajj 2027</em> packages
              </>
            }
          />
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {others.map((p) => (
              <PackageCard key={p.slug} pkg={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: `${pkg.name}: Hajj 2027 from Bangalore`,
          description: pkg.seoDescription,
          url: `${site.url}/hajj-packages-2027/${pkg.slug}`,
          image: `${site.url}${pkg.image}`,
          touristType: "Hajj pilgrims",
          provider: { "@id": `${site.url}/#organization` },
          offers: {
            "@type": "Offer",
            price: pkg.prices.quad,
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            validThrough: site.bookByIso,
            url: `${site.url}/hajj-packages-2027/${pkg.slug}`,
            description: "Per person, 4 sharing, plus 5% GST and 2% TCS",
          },
          itinerary: {
            "@type": "ItemList",
            itemListElement: pkg.itinerary.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `${s.dates}: ${s.stay}`,
            })),
          },
        }}
      />
    </>
  );
}
