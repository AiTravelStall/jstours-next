import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { PageHero } from "@/components/page-hero";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Hajj 2027 FAQs | Prices, Hotels, Aziziya, Refunds and Documents",
  description:
    "Hajj 2027 from Bangalore: approval, packages and hotels, Aziziya rooms, prices and taxes, last date to book (28 January 2027), refunds, documents and mahram rules.",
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
        intro="Last date to book: 28 January 2027. For anything not answered here, WhatsApp or call +91 90199 11662."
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
