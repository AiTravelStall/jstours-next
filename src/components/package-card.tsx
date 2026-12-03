import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, CalendarDays, Tent } from "lucide-react";
import { WhatsAppButton, packageWhatsAppMessage } from "./cta";
import { hotels, type HajjPackage } from "@/lib/packages";
import { inr } from "@/lib/site";

export function PackageCard({ pkg, priority = false }: { pkg: HajjPackage; priority?: boolean }) {
  const href = `/hajj-packages-2027/${pkg.slug}`;
  const stayHotels = [...new Set(pkg.itinerary.flatMap((s) => (s.hotel && s.hotel !== "aziziya" ? [s.hotel] : [])))];
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-card transition hover:-translate-y-1 hover:shadow-xl lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-0 ${
        pkg.recommended ? "border-gold-500 ring-2 ring-gold-400/60" : "border-line"
      }`}
    >
      <Link href={href} className="relative block aspect-[2/1] overflow-hidden sm:aspect-[16/10]" tabIndex={-1} aria-hidden="true">
        <Image
          src={pkg.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-[50%_55%] transition duration-700 group-hover:scale-105"
          priority={priority}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-green-950/10 to-transparent" />
        {pkg.recommended && (
          <span className="absolute left-4 top-4 rounded-full bg-gold-metal px-3 py-1 text-sm font-bold">Recommended</span>
        )}
        <span className="absolute bottom-4 left-4 rounded-md bg-white/15 px-2.5 py-1 text-sm font-semibold text-white backdrop-blur">
          {pkg.duration}
        </span>
      </Link>

      <div className="px-6 pt-6">
        <h3 className="text-2xl font-bold text-green-800">
          <Link href={href} className="hover:underline">
            {pkg.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-gold-600">{pkg.aziziya ? "Includes Aziziya stay" : "No Aziziya stay"}</p>
      </div>

      <ul className="mt-4 space-y-2.5 px-6 text-[15px] text-ink">
        <li className="flex gap-2.5">
          <CalendarDays className="mt-0.5 size-4 shrink-0 text-green-600" />
          {pkg.dates}
        </li>
        <li className="flex gap-2.5">
          <BedDouble className="mt-0.5 size-4 shrink-0 text-green-600" />
          {stayHotels.map((h) => hotels[h].name.replace(/ \(formerly [^)]+\)|, Madinah/g, "")).join(" · ")}
        </li>
        <li className="flex gap-2.5">
          <Tent className="mt-0.5 size-4 shrink-0 text-green-600" />
          VIP &apos;A&apos; Category tents, Zone 1
        </li>
      </ul>

      <div className="mt-auto px-6 pb-6 pt-5">
        <p className="text-sm text-muted">From, per person (4 sharing)</p>
        <p className="text-3xl font-bold text-green-900">{inr(pkg.prices.quad)}</p>
        <p className="text-sm text-muted">plus 5% GST and 2% TCS</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Link
            href={href}
            className="inline-flex min-h-11 items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-green-700 px-3 py-3 text-sm font-semibold text-green-700 transition hover:bg-mint-50"
          >
            View package <ArrowRight className="size-4" />
          </Link>
          <WhatsAppButton message={packageWhatsAppMessage(pkg.name)} className="px-3">
            WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </article>
  );
}
