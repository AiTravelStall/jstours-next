import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, CalendarDays, Plane, Tent } from "lucide-react";
import { QuoteButton } from "./quote";
import { hotels, type HajjPackage } from "@/lib/packages";

export function PackageCard({ pkg, priority = false }: { pkg: HajjPackage; priority?: boolean }) {
  const href = `/hajj-packages-2027/${pkg.slug}`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden="true">
        <Image
          src={pkg.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
          priority={priority}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-green-950/10 to-transparent" />
        {pkg.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-gold-metal px-3 py-1 text-xs font-bold">
            {pkg.badge}
          </span>
        )}
        <span className="absolute bottom-4 left-4 rounded-md bg-white/15 px-2.5 py-1 text-sm font-semibold text-white backdrop-blur">
          {pkg.duration}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-green-800">
          <Link href={href} className="hover:underline">
            {pkg.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-gold-600">{pkg.brochureTitle}</p>

        <ul className="mt-5 space-y-2.5 text-sm text-ink">
          <li className="flex gap-2.5">
            <CalendarDays className="mt-0.5 size-4 shrink-0 text-green-600" />
            Departure 10th May · Return {pkg.return.replace(" 2027", "")}
          </li>
          <li className="flex gap-2.5">
            <BedDouble className="mt-0.5 size-4 shrink-0 text-green-600" />
            {pkg.keyHotels.map((h) => hotels[h].name).join(" · ")}
          </li>
          <li className="flex gap-2.5">
            <Tent className="mt-0.5 size-4 shrink-0 text-green-600" />
            VIP Tents &apos;A&apos; Category Zone 1
          </li>
          <li className="flex gap-2.5">
            <Plane className="mt-0.5 size-4 shrink-0 text-green-600" />
            Saudi Airlines
          </li>
        </ul>

        <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
          <Link
            href={href}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-green-700 px-4 py-3 text-sm font-semibold text-green-700 transition hover:bg-mint-50"
          >
            Itinerary <ArrowRight className="size-4" />
          </Link>
          <QuoteButton packageSlug={pkg.slug} className="px-3">
            Get Quote
          </QuoteButton>
        </div>
      </div>
    </article>
  );
}
