import Link from "next/link";
import { Info } from "lucide-react";
import { aziziyaNote, packages, sharing, taxNote } from "@/lib/packages";
import { inr } from "@/lib/site";

const rows: { label: string; values: string[] }[] = [
  { label: "Duration", values: packages.map((p) => p.duration) },
  { label: "Dates", values: packages.map((p) => p.dates) },
  { label: "Makkah, before Hajj (10 to 14 May)", values: packages.map((p) => p.makkahBefore) },
  { label: "5 days of Hajj (14 to 18 May)", values: packages.map(() => "Mina and Arafat") },
  { label: "Makkah, after Hajj", values: packages.map((p) => p.makkahAfter) },
  { label: "Madinah", values: packages.map((p) => p.madinah) },
  { label: "Aziziya stay", values: packages.map((p) => (p.aziziya ? "Yes" : "No")) },
  { label: "Mina tents", values: packages.map(() => "VIP 'A' Category, Zone 1") },
];

/** Prices only, sized to fit a phone without sideways scrolling. */
function PriceMatrix() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white shadow-card">
      <table className="w-full text-left text-[13px] sm:text-sm">
        <caption className="sr-only">Hajj 2027 prices per person</caption>
        <thead>
          <tr className="bg-green-800 text-white">
            <th scope="col" className="px-2.5 py-3 font-semibold">₹ per person</th>
            {sharing.map((s) => (
              <th key={s.key} scope="col" className="px-1.5 py-3 text-right font-semibold leading-tight last:pr-2.5">
                {s.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {packages.map((p) => (
            <tr key={p.slug} className={p.recommended ? "bg-gold-200/25" : ""}>
              <th scope="row" className="px-2.5 py-3">
                <Link href={`/hajj-packages-2027/${p.slug}`} className="inline-flex min-h-11 items-center font-bold text-green-800 underline underline-offset-2">
                  {p.name}
                </Link>
                <span className="block text-[13px] font-normal text-muted">{p.duration}</span>
              </th>
              {sharing.map((s) => (
                <td key={s.key} className="whitespace-nowrap px-1.5 py-3 text-right font-bold tabular-nums text-green-900 last:pr-2.5">
                  {p.prices[s.key].toLocaleString("en-IN")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Full comparison table from the confirmed facts, with prices for 4, 3 and 2 sharing.
 * compactOnMobile swaps it for the price-only matrix below 768px (the full table is on /hajj-packages-2027).
 */
export function PriceTable({ compactOnMobile = false }: { compactOnMobile?: boolean }) {
  return (
    <>
      {compactOnMobile && (
        <div className="md:hidden">
          <PriceMatrix />
          <Link href="/hajj-packages-2027#compare" className="mt-3 inline-flex min-h-11 items-center text-[15px] font-semibold text-green-700 underline underline-offset-2">
            Compare hotels, dates and prices in full
          </Link>
        </div>
      )}
      <div className={`overflow-x-auto rounded-2xl border border-line bg-white shadow-card ${compactOnMobile ? "hidden md:block" : ""}`}>
        <table className="w-full min-w-[760px] text-left text-[15px]">
          <caption className="sr-only">Hajj 2027 packages and prices compared</caption>
          <thead>
            <tr className="bg-green-800 text-white">
              <th scope="col" className="w-[22%] px-5 py-4 font-semibold">&nbsp;</th>
              {packages.map((p) => (
                <th key={p.slug} scope="col" className={`px-5 py-4 font-semibold ${p.recommended ? "bg-green-700" : ""}`}>
                  <Link href={`/hajj-packages-2027/${p.slug}`} className="inline-flex min-h-11 items-center text-lg hover:underline">
                    {p.name}
                  </Link>
                  {p.recommended && (
                    <span className="pill pill-gold ml-2 align-middle">
                      Recommended
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row" className="px-5 py-3.5 align-top font-medium text-muted">
                  {r.label}
                </th>
                {r.values.map((v, i) => (
                  <td key={i} className={`px-5 py-3.5 align-top text-ink ${packages[i].recommended ? "bg-gold-200/20" : ""}`}>
                    {v}
                  </td>
                ))}
              </tr>
            ))}
            {sharing.map((s) => (
              <tr key={s.key} className="bg-mint-50/60">
                <th scope="row" className="px-5 py-3.5 font-semibold text-green-900">
                  {s.label}, per person
                </th>
                {packages.map((p) => (
                  <td key={p.slug} className={`px-5 py-3.5 text-lg font-bold text-green-900 ${p.recommended ? "bg-gold-200/30" : ""}`}>
                    {inr(p.prices[s.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted">All prices: {taxNote.replace("Prices are ", "")}</p>
      <ul className="mt-6 space-y-3 text-[15px]">
        <li className="flex gap-3 rounded-xl border border-gold-400 bg-gold-200/30 p-4">
          <Info className="mt-0.5 size-5 shrink-0 text-gold-600" />
          <span>
            <strong className="text-green-900">Aziziya rooms.</strong> {aziziyaNote}
          </span>
        </li>
        <li className="flex gap-3 rounded-xl border border-line bg-white p-4">
          <Info className="mt-0.5 size-5 shrink-0 text-gold-600" />
          <span>Qurbani: SAR 750 per person. Business Class: ₹95,000 per person, subject to availability.</span>
        </li>
      </ul>
    </>
  );
}

/** Price list for one package. */
export function PackagePrices({ prices }: { prices: (typeof packages)[number]["prices"] }) {
  return (
    <dl className="divide-y divide-line">
      {sharing.map((s) => (
        <div key={s.key} className="flex items-baseline justify-between gap-4 py-3">
          <dt className="text-[15px] text-muted">{s.label}, per person</dt>
          <dd className="text-lg font-bold text-green-900">{inr(prices[s.key])}</dd>
        </div>
      ))}
    </dl>
  );
}
