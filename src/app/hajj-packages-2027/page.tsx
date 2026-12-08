import type { Metadata } from "next";
import { CallButton, WhatsAppButton } from "@/components/cta";
import { CtaBand } from "@/components/cta-band";
import { PackageCard } from "@/components/package-card";
import { PageHero } from "@/components/page-hero";
import { PriceTable } from "@/components/price-table";
import { SectionHeading } from "@/components/section-heading";
import { fromPrice, packages } from "@/lib/packages";
import { inr, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hajj Packages 2027 Prices from Bangalore",
  description: `Platinum 13, Signature 20 and Gold 30 from Bangalore: Fairmont Makkah, Biltmore (Ex-Oberoi) Madinah, VIP Zone 1 tents. From ${inr(fromPrice)} per person + GST and TCS.`,
  alternates: { canonical: "/hajj-packages-2027" },
};

export default function PackagesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Hajj Packages 2027", href: "/hajj-packages-2027" }]}
        eyebrow={`Departure 10 May 2027 · Book by ${site.bookBy}`}
        title={
          <>
            Hajj 2027 packages and <span className="text-gold-gradient">prices</span>
          </>
        }
        intro="All packages depart Bengaluru on 10 May 2027 on Saudi Airlines, with VIP 'A' category tents in Mina Zone 1. Prices are per person, plus 5% GST and 2% TCS."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppButton className="px-6 py-3.5" />
          <CallButton variant="outline-light" className="px-6 py-3.5" />
        </div>
      </PageHero>

      <section aria-labelledby="all-packages" className="py-14 lg:py-20">
        <h2 id="all-packages" className="sr-only">
          The three Hajj 2027 packages
        </h2>
        <div className="container-x grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((p) => (
            <PackageCard key={p.slug} pkg={p} />
          ))}
        </div>
      </section>

      <section id="compare" className="scroll-mt-24 bg-ivory py-14 lg:py-20">
        <div className="container-x">
          <SectionHeading
            title={
              <>
                Compare the <em>packages</em>
              </>
            }
          />
          <div className="mt-8">
            <PriceTable />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
