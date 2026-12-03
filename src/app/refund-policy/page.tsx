import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cancellation and Refund Policy, Hajj 2027",
  description: "J.S. Tours & Travels Hajj 2027 cancellation charges: ₹50,000 before visa, ₹1,00,000 after visa, no refund from 26 March 2027.",
  alternates: { canonical: "/refund-policy" },
};

const charges = [
  { when: "After booking, before your Hajj visa is granted", charge: "₹50,000" },
  { when: "After your Hajj visa is granted", charge: "₹1,00,000" },
  { when: "45 days or less before departure (from 26 March 2027)", charge: "No refund" },
];

export default function RefundPolicyPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Refund policy", href: "/refund-policy" }]} title="Cancellation and refund policy, Hajj 2027" />
      <section className="py-14 lg:py-20">
        <div className="container-x max-w-3xl space-y-6 text-base leading-relaxed text-muted lg:text-[17px]">
          <p>
            If you cancel your booking, we refund the amount you have paid minus the cancellation charge below. Charges are
            per person.
          </p>
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <table className="w-full text-left text-[15px]">
              <thead className="bg-mint-50 text-sm text-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">When you cancel</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Cancellation charge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-ink">
                {charges.map((c) => (
                  <tr key={c.when}>
                    <td className="px-5 py-4">{c.when}</td>
                    <td className="px-5 py-4 font-bold text-green-900">{c.charge}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            To cancel, call or WhatsApp{" "}
            <a href={site.phone.href} className="font-semibold text-green-700 underline underline-offset-2">
              {site.phone.label}
            </a>{" "}
            and confirm by email to{" "}
            <a href={`mailto:${site.emails[0]}`} className="font-semibold text-green-700 underline underline-offset-2">
              {site.emails[0]}
            </a>
            . Refunds are paid to the account the payment came from.
          </p>
        </div>
      </section>
    </>
  );
}
