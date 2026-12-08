import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { InterestForm } from "@/components/lead-forms";
import { PageHero } from "@/components/page-hero";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Hajj 2027 FAQs: Prices, Aziziya, Refunds",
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
        image="hajjEssentials"
        intro="Last date to book: 28 January 2027. For anything not answered here, WhatsApp or call +91 90199 11662."
      />
      <section className="py-16 lg:py-24">
        <div className="container-x max-w-3xl">
          <Faq items={faqs} />
        </div>
      </section>
      <section aria-labelledby="interest-title" className="bg-mint-50 py-14 lg:py-20">
        <div className="container-x max-w-4xl">
          <h2 id="interest-title" className="text-2xl font-bold text-green-900 sm:text-3xl">
            Planning Hajj 2028 or Umrah?
          </h2>
          <p className="mt-2 text-[15px] text-muted lg:text-base">
            Leave your WhatsApp number and we&apos;ll tell you as soon as dates and packages are announced.
          </p>
          <div className="mt-6">
            <InterestForm />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
