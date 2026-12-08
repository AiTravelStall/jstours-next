import type { Metadata } from "next";
import Link from "next/link";
import { BedDouble, CalendarDays, MapPin } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { HotelPhoto } from "@/components/hotel-photo";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { hotelDetails, hotels, staysAt, type HotelId } from "@/lib/packages";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hajj 2027 Hotels in Makkah and Madinah",
  description:
    "Hotel Fairmont Makkah in the Clock Tower facing the Haram, Hotel Biltmore (Ex-Oberoi) beside Masjid an-Nabawi, and every hotel on our Hajj 2027 packages.",
  alternates: { canonical: "/hotels" },
};

const order: HotelId[] = ["fairmont", "biltmore", "makkah-hotel", "makkah-tower", "madina-hilton", "aziziya"];

export default function HotelsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Hotels", href: "/hotels" }]}
        eyebrow="Hajj 2027 · Makkah and Madinah"
        title="Our Hajj 2027 hotels in Makkah and Madinah"
        intro="Platinum 13 and Signature 20 stay at Hotel Fairmont Makkah, in the Makkah Clock Tower facing Masjid al-Haram, and Hotel Biltmore (Ex-Oberoi) beside Masjid an-Nabawi. Gold 30 stays at Hotel Makkah Tower and Hotel Madina Hilton."
      />

      <nav aria-label="Hotels on this page" className="border-b border-line bg-mint-50">
        <ul className="container-x flex gap-2 overflow-x-auto py-3 text-sm font-semibold">
          {order.map((id) => (
            <li key={id} className="shrink-0">
              <a href={`#${id}`} className="flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-green-800 hover:border-green-600">
                {hotels[id].name.replace(/ \(formerly [^)]+\)|, Madinah/g, "")}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-x space-y-12 py-14 lg:space-y-16 lg:py-20">
        {order.map((id, i) => {
          const h = hotels[id];
          const d = hotelDetails[id];
          const stays = staysAt(id);
          return (
            <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 grid items-center gap-6 md:grid-cols-2 md:gap-10">
              <div className={`relative aspect-[16/10] overflow-hidden rounded-2xl shadow-card ${i % 2 ? "md:order-2" : ""}`}>
                <HotelPhoto hotel={h} sizes="(min-width: 768px) 50vw, 100vw" />
                <span className="pill pill-gold absolute left-4 top-4">{h.city}</span>
              </div>
              <div>
                <h2 id={`${id}-title`} className="text-2xl font-bold text-green-900 sm:text-3xl">
                  {h.name}
                </h2>
                <dl className="mt-5 space-y-4 text-[15px] leading-relaxed lg:text-base">
                  <div>
                    <dt className="flex items-center gap-3 font-semibold text-green-900">
                      <MapPin className="size-5 shrink-0 text-gold-600" aria-hidden="true" />
                      Location
                    </dt>
                    <dd className="pl-8 text-muted">{d.location}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-3 font-semibold text-green-900">
                      <CalendarDays className="size-5 shrink-0 text-gold-600" aria-hidden="true" />
                      Packages and dates
                    </dt>
                    <dd className="pl-8">
                      <ul className="text-muted">
                        {stays.map((s) => (
                          <li key={s.pkg.slug + s.dates}>
                            <Link href={`/hajj-packages-2027/${s.pkg.slug}`} className="font-semibold text-green-700 underline underline-offset-2">
                              {s.pkg.name}
                            </Link>
                            : {s.dates} 2027
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-3 font-semibold text-green-900">
                      <BedDouble className="size-5 shrink-0 text-gold-600" aria-hidden="true" />
                      Room sharing
                    </dt>
                    <dd className="pl-8 text-muted">{d.sharing}</dd>
                  </div>
                </dl>
              </div>
            </section>
          );
        })}
        <p className="text-sm text-muted">Hotels are subject to change as per availability and the decisions of the Saudi authorities.</p>
      </div>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Hotels on J.S. Tours & Travels Hajj 2027 packages",
          itemListElement: order.map((id, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Hotel",
              name: hotels[id].name,
              description: hotelDetails[id].location,
              url: `${site.url}/hotels#${id}`,
              address: { "@type": "PostalAddress", addressLocality: hotels[id].city, addressCountry: "SA" },
            },
          })),
        }}
      />
    </>
  );
}
