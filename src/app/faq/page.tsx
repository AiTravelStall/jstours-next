import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { PageHero } from "@/components/page-hero";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Hajj 2027 FAQs | Packages, Hotels, Tents & Documents",
  description:
    "Answers to common questions about J.S. Tours & Travels Hajj 2027 packages from Bangalore: departure dates, hotels, VIP tents in Mina, inclusions, documents and booking.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "FAQ", href: "/faq" }]}
        eyebrow="Hajj 2027"
        title={
          <>
            Frequently Asked <span className="text-gold-gradient">Questions</span>
          </>
        }
        intro="Everything you need to know before you book your Hajj with J.S. Tours & Travels."
      />
      <section className="py-16 lg:py-24">
        <div className="container-x max-w-3xl">
          <Faq items={faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
