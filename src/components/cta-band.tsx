import { Phone } from "lucide-react";
import { StarPattern } from "./ornaments";
import { QuoteButton } from "./quote";
import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-luxe py-20 text-white">
      <div className="gold-hairline absolute inset-x-0 top-0" />
      <StarPattern id="cta-pattern" className="pointer-events-none absolute inset-0 text-gold-400/[0.08]" />
      <div className="container-x relative text-center">
        <p lang="ar" dir="rtl" className="font-arabic text-3xl text-gold-400">
          وَأَذِّن فِي النَّاسِ بِالْحَجِّ
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold text-balance sm:text-4xl">
          Hajj 2027 Bookings are Now Open! <span className="text-gold-gradient">Secure your seat now!</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/75">
          HGO seats are limited. Request your quotation today and our team will personally guide you through the next steps.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <QuoteButton variant="gold" className="px-7 py-3.5">
            Request Quotation
          </QuoteButton>
          <a href={site.phone.href} className="inline-flex items-center gap-2 rounded-lg border border-white/60 px-7 py-3.5 text-sm font-semibold hover:bg-white hover:text-green-800">
            <Phone className="size-4" /> {site.phone.label}
          </a>
        </div>
      </div>
    </section>
  );
}
