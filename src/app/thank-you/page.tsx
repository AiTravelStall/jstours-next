import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { ConversionTracker } from "@/components/conversion";
import { WhatsAppButton } from "@/components/cta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank you",
  description: "We have your details. Yasin Sharieff from J.S. Tours will call you within one working day.",
  alternates: { canonical: "/thank-you" },
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <section className="bg-luxe py-20 text-white lg:py-28">
      <ConversionTracker />
      <div className="container-x max-w-2xl text-center">
        <CheckCircle2 className="mx-auto size-14 text-gold-400" />
        <h1 className="mt-5 text-4xl font-bold tracking-tight">Thank you.</h1>
        <p className="mt-5 text-lg leading-relaxed text-white/85">
          Yasin Sharieff from J.S. Tours will call you within one working day. For a faster reply, WhatsApp us on{" "}
          {site.phone.label}.
        </p>
        <p className="mt-3 text-white/70">If you added your email, the package details and prices are on their way.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <WhatsAppButton className="px-7 py-3.5">WhatsApp us</WhatsAppButton>
          <Link
            href="/hajj-guide/day-by-day"
            className="inline-flex min-h-11 items-center rounded-lg border border-white/60 px-7 py-3.5 text-sm font-semibold hover:bg-white hover:text-green-800"
          >
            Read the Hajj guide, day by day
          </Link>
        </div>
      </div>
    </section>
  );
}
