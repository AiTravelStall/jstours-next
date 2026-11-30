import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { PackageCard } from "@/components/package-card";
import { PageHero } from "@/components/page-hero";
import { QuoteButton } from "@/components/quote";
import { SectionHeading } from "@/components/section-heading";
import { hotels, packages } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Hajj Packages 2027 from Bangalore | Premium & Non-Shifting",
  description:
    "Compare J.S. Tours & Travels Hajj 2027 packages from Bangalore: Short Platinum Non Shifting (13–14 days), Deluxe Platinum (20–21 days) and Normal Golden (30–32 days). Saudi Airlines, VIP Tents 'A' Category Zone 1.",
  alternates: { canonical: "/hajj-packages-2027" },
};

const rows: { label: string; values: (string | boolean)[] }[] = [
  { label: "Duration", values: packages.map((p) => p.duration) },
  { label: "Departure", values: packages.map((p) => p.departure) },
  { label: "Return", values: packages.map((p) => p.return) },
  { label: "Flight", values: packages.map(() => "Saudi Airlines") },
  { label: "Mina Tents", values: packages.map(() => "VIP 'A' Category Zone 1") },
  {
    label: "Makkah Hotel",
    values: packages.map((p) => p.itinerary.filter((s) => s.hotel && hotels[s.hotel].city === "Makkah" && s.hotel !== "aziziya").map((s) => s.stay).join(" + ")),
  },
  {
    label: "Madinah Hotel",
    values: packages.map((p) => p.itinerary.filter((s) => s.hotel && hotels[s.hotel].city === "Madinah").map((s) => s.stay.replace("Stay in ", "")).join(" + ")),
  },
  { label: "Non-shifting (no Aziziya)", values: packages.map((p) => !p.itinerary.some((s) => s.hotel === "aziziya")) },
  { label: "Scholar-guided Ziyarat", values: packages.map(() => true) },
  { label: "Group Leader for entire journey", values: packages.map(() => true) },
  { label: "Buffet, laundry, Zamzam & Haj kit", values: packages.map(() => true) },
];

export default function PackagesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Hajj Packages 2027", href: "/hajj-packages-2027" }]}
        eyebrow="Departure 10th May 2027 · Saudi Airlines"
        title={
          <>
            Hajj Packages 2027 <span className="text-gold-gradient">from Bangalore</span>
          </>
        }
        intro="Three premium journeys by a Govt. approved Hajj Group Organiser, each with VIP Tents 'A' Category Zone 1 for the 5 days of Hajj."
      />

      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((p, i) => (
            <PackageCard key={p.slug} pkg={p} priority={i === 0} />
          ))}
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading
            title={
              <>
                Compare <em>Packages</em>
              </>
            }
            intro="Pricing depends on 2, 3 or 4 sharing. Request a quotation and our team will share a personalised quote."
          />
          <div className="mt-10 overflow-x-auto rounded-2xl border border-line bg-white shadow-card">
            <table className="w-full min-w-[720px] text-left text-sm">
              <caption className="sr-only">Hajj 2027 package comparison</caption>
              <thead>
                <tr className="bg-green-700 text-white">
                  <th scope="col" className="w-1/4 px-5 py-4 font-semibold">&nbsp;</th>
                  {packages.map((p) => (
                    <th key={p.slug} scope="col" className="px-5 py-4 font-semibold">
                      <Link href={`/hajj-packages-2027/${p.slug}`} className="hover:underline">
                        {p.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((r) => (
                  <tr key={r.label} className="even:bg-mint-50/50">
                    <th scope="row" className="px-5 py-3.5 font-medium text-muted">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={i} className="px-5 py-3.5 text-ink">
                        {typeof v === "boolean" ? (
                          v ? (
                            <Check className="size-5 text-green-600" aria-label="Yes" />
                          ) : (
                            <Minus className="size-5 text-muted/50" aria-label="No" />
                          )
                        ) : (
                          v
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="px-5 py-4 font-medium text-muted">
                    Pricing
                  </th>
                  {packages.map((p) => (
                    <td key={p.slug} className="px-5 py-4">
                      <QuoteButton packageSlug={p.slug} className="w-full px-3 py-2.5">
                        Request Quotation
                      </QuoteButton>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
