import { Building2, Tent } from "lucide-react";
import type { ItineraryStop } from "@/lib/packages";

export function Itinerary({ stops }: { stops: ItineraryStop[] }) {
  return (
    <ol className="relative space-y-4 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-px before:bg-gold-400/60">
      {stops.map((s) => (
        <li key={s.dates} className="relative flex gap-4">
          <span
            className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full ring-4 ring-white ${
              s.isHajj ? "bg-gold-500 text-green-950" : "bg-green-700 text-white"
            }`}
          >
            {s.isHajj ? <Tent className="size-5" /> : <Building2 className="size-5" />}
          </span>
          <div
            className={`flex flex-1 flex-col gap-1 rounded-xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between ${
              s.isHajj ? "border-gold-400 bg-gold-200/30" : "border-line bg-white"
            }`}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">{s.dates}</p>
              <p className="font-semibold text-green-900">{s.stay}</p>
              {s.isHajj && <p className="text-sm text-muted">Mina · Arafat · Muzdalifah in VIP Tents &apos;A&apos; Category Zone 1</p>}
            </div>
            {s.days && <span className="text-sm font-medium text-muted">{s.days}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}
