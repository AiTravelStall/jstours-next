import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { inr, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Booking Terms, Hajj 2027",
  description:
    "Hajj 2027 booking terms: prices per person plus 5% GST and 2% TCS, Aziziya sharing, ₹8,56,000 advance, documents, mahram policy and date changes.",
  alternates: { canonical: "/terms" },
};

const sections: { title: string; points: React.ReactNode[] }[] = [
  {
    title: "Prices and taxes",
    points: [
      "All prices are per person, in Indian rupees, for the room sharing you book (4, 3 or 2 sharing).",
      "GST at 5% and TCS at 2% are added to the package price.",
      "Extras such as Qurbani (SAR 750 per person), a twin room in Aziziya (SAR 4,000 per person) and Business Class (₹95,000 per person, subject to availability) are charged separately.",
    ],
  },
  {
    title: "Aziziya rooms",
    points: [
      "On Signature 20 and Gold 30, Aziziya rooms are shared 4 or 5 to a room, whatever sharing you book in the hotels.",
      "A twin room in Aziziya costs SAR 4,000 extra per person, including for pilgrims on the 2-sharing price.",
    ],
  },
  {
    title: "Booking and payment",
    points: [
      `An advance of ${inr(site.advance)} per person is due at booking, with your original passport and 3 photos on a white background.`,
      "Full payment is due one month before departure.",
      "We also need your PAN card copy, email address and phone number.",
      `The last date to book is ${site.bookBy}, the Saudi deadline for uploading pilgrim data. Seats may close earlier if they sell out.`,
      "Bank details are shared only on a verified call from our office numbers. Never pay anyone who contacts you from another number.",
    ],
  },
  {
    title: "Documents and health",
    points: [
      "Your passport must be machine-readable and valid until at least 31 December 2027 (Haj Committee of India circular for Haj 2027).",
      "Meningococcal ACWY vaccination is mandatory (Saudi Ministry of Health). Follow the Saudi Ministry of Health list for 1448H once published.",
    ],
  },
  {
    title: "Who can travel",
    points: [
      "We do not accept women travelling without a mahram.",
      "For elderly pilgrims, a doctor travels with the group and we arrange rooms near the lift on request. Wheelchairs are not included: please bring one from Bangalore or buy one in Saudi Arabia.",
    ],
  },
  {
    title: "Dates, flights and hotels",
    points: [
      "Flight dates and hotels are subject to change as per availability and the decisions of the Saudi authorities.",
      "Hajj dates depend on the moon sighting. 8 Dhul Hijjah is expected on 14 May 2027 and the Day of Arafah on 15 May 2027.",
      "Saudi authorities do not currently allow Kidana bookings for Indian nationals. We will reserve Kidana on request only if approval comes.",
    ],
  },
  {
    title: "Cancellation",
    points: [
      <>
        Cancellation charges and refunds are set out in our{" "}
        <Link href="/refund-policy" className="font-semibold text-green-700 underline underline-offset-2">
          cancellation and refund policy
        </Link>
        .
      </>,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Terms", href: "/terms" }]}
        title="Booking terms, Hajj 2027"
        intro="These terms apply to Hajj 2027 bookings with J.S. Tours & Travels."
      />
      <section className="py-14 lg:py-20">
        <div className="container-x max-w-3xl space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-2xl font-bold text-green-900">{s.title}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted marker:text-gold-600 lg:text-[17px]">
                {s.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className="text-base text-muted">
            Questions? Call or WhatsApp{" "}
            <a href={site.phone.href} className="font-semibold text-green-700 underline underline-offset-2">
              {site.phone.label}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
