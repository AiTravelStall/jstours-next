import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarDays, Check, Clock, Info, Plane, Plus, Tent } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { Itinerary } from "@/components/itinerary";
import { JsonLd } from "@/components/json-ld";
import { PackageCard } from "@/components/package-card";
import { PageHero } from "@/components/page-hero";
import { QuoteButton } from "@/components/quote";
import { SectionHeading } from "@/components/section-heading";
import { addOns, getPackage, hotels, importantNotes, inclusions, packages } from "@/lib/packages";
import { site, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hajj-packages-2027/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) return {};
  return {
    title: { absolute: `${pkg.seoTitle} | J.S. Tours` },
    description: pkg.seoDescription,
    alternates: { canonical: `/hajj-packages-2027/${pkg.slug}` },
    openGraph: { title: pkg.seoTitle, description: pkg.seoDescription, url: `/hajj-packages-2027/${pkg.slug}` },
  };
}

export default async function PackagePage({ params }: PageProps<"/hajj-packages-2027/[slug]">) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const stayHotels = [...new Set(pkg.itinerary.flatMap((s) => (s.hotel ? [s.hotel] : [])))]
    .map((id) => hotels[id])
    .filter((h) => h.id !== "makkah-hotel");
  const others = packages.filter((p) => p.slug !== pkg.slug);

  const facts = [
    { icon: Clock, label: "Duration", value: pkg.duration },
    { icon: CalendarDays, label: "Departure", value: pkg.departure },
    { icon: CalendarDays, label: "Return", value: pkg.return },
    { icon: Plane, label: "Flight", value: "Saudi Airlines" },
    { icon: Tent, label: "Mina", value: "VIP 'A' Category Zone 1" },
  ];

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Hajj Packages 2027", href: "/hajj-packages-2027" },
          { name: pkg.name, href: `/hajj-packages-2027/${pkg.slug}` },
        ]}
        eyebrow={`Hajj 2027 · ${pkg.brochureTitle}`}
        title={pkg.name}
        intro={pkg.summary}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <QuoteButton packageSlug={pkg.slug} variant="gold" className="px-6 py-3.5">
            Request Quotation
          </QuoteButton>
          <a
            href={whatsappLink(`Assalamu Alaikum, I'm interested in the ${pkg.name} for Hajj 2027.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg border border-white/60 px-6 py-3.5 text-sm font-semibold hover:bg-white hover:text-green-800"
          >
            Ask on WhatsApp
          </a>
        </div>
      </PageHero>

      <section aria-label="Package facts" className="border-b border-line bg-mint-50">
        <dl className="container-x grid grid-cols-2 gap-6 py-6 sm:grid-cols-3 lg:grid-cols-5">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <Icon className="size-5 shrink-0 text-green-700" />
              <div>
                <dt className="text-xs text-muted">{label}</dt>
                <dd className="text-sm font-semibold text-green-900">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_360px] lg:py-20">
        <div className="space-y-16">
          <section>
            <SectionHeading
              title={
                <>
                  Day-by-Day <em>Itinerary</em>
                </>
              }
              intro={`Departure ${pkg.departure} · Return ${pkg.return}`}
            />
            <div className="mt-8">
              <Itinerary stops={pkg.itinerary} />
            </div>
          </section>

          <section>
            <SectionHeading
              title={
                <>
                  Your <em>Hotels</em>
                </>
              }
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {stayHotels.map((h) => (
                <article key={h.id} className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
                  <div className="relative aspect-[16/10]">
                    <Image src={h.image} alt="" fill sizes="(min-width: 640px) 380px, 100vw" className="object-cover" />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-green-800">
                      {h.city}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-green-900">{h.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{h.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading
              title={
                <>
                  Package <em>Includes</em>
                </>
              }
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {inclusions.map((item) => (
                <li key={item} className="flex gap-3 rounded-xl border border-line bg-white p-4 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionHeading
              title={
                <>
                  Optional <em>Upgrades</em>
                </>
              }
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {addOns.map((a) => (
                <li key={a.title} className="rounded-xl border border-gold-400/60 bg-gold-200/20 p-5">
                  <Plus className="size-5 text-gold-600" />
                  <h3 className="mt-2 font-bold text-green-900">{a.title}</h3>
                  <p className="mt-1 text-sm text-muted">{a.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionHeading
              title={
                <>
                  Important <em>Notes</em>
                </>
              }
            />
            <ul className="mt-8 space-y-3">
              {importantNotes.map((n) => (
                <li key={n} className="flex gap-3 text-sm text-muted">
                  <Info className="mt-0.5 size-4 shrink-0 text-gold-600" />
                  {n}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            <div className="relative aspect-[16/10]">
              <Image src={pkg.image} alt="" fill sizes="360px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 to-transparent" />
              <p className="absolute bottom-4 left-5 text-lg font-bold text-white">{pkg.duration}</p>
            </div>
            <div className="p-6">
              <p className="text-sm text-muted">Available in</p>
              <p className="font-semibold text-green-900">2, 3 or 4 in a Room Sharing</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Get the full package details in your inbox and a personalised quotation from our team.
              </p>
              <QuoteButton packageSlug={pkg.slug} className="mt-5 w-full py-3.5">
                Request Quotation
              </QuoteButton>
              <a href={site.phone.href} className="mt-3 block text-center text-sm font-semibold text-green-700 hover:underline">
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
                Other <em>Hajj 2027</em> Packages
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
