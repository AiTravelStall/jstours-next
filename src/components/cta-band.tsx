import Link from "next/link";
import { CallButton, WhatsAppButton } from "./cta";
import { StarPattern } from "./ornaments";
import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-luxe py-16 text-white lg:py-20">
      <div className="gold-hairline absolute inset-x-0 top-0" />
      <StarPattern id="cta-pattern" className="pointer-events-none absolute inset-0 text-gold-400/[0.08]" />
      <div className="container-x relative text-center">
        <p lang="ar" dir="rtl" className="font-arabic text-3xl text-gold-400">
          وَأَذِّن فِي النَّاسِ بِالْحَجِّ
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold text-balance sm:text-4xl">
          Hajj 2027 seats are <span className="text-gold-gradient">limited</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
          Book by {site.bookBy}. WhatsApp or call us, or visit our office on Cunningham Road.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <WhatsAppButton className="px-7 py-3.5">WhatsApp us</WhatsAppButton>
          <CallButton variant="outline-light" className="px-7 py-3.5" />
        </div>
        <p className="mt-5 text-[15px] text-white/75">
          Prefer we call you?{" "}
          <Link href="/contact#call-back" className="font-semibold text-gold-200 underline underline-offset-2">
            Request a call back
          </Link>
        </p>
      </div>
    </section>
  );
}
