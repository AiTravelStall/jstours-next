import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { JsonLd } from "./json-ld";
import type { Faq as FaqItem } from "@/lib/faqs";

/** Accessible accordion using native <details>, with FAQPage structured data. */
export function Faq({
  items,
  withSchema = true,
  openFirst = true,
}: {
  items: FaqItem[];
  withSchema?: boolean;
  openFirst?: boolean;
}) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {items.map((f, i) => (
        <details key={f.q} className="group px-6 [&_summary::-webkit-details-marker]:hidden" open={openFirst && i === 0}>
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-green-900">
            {f.q}
            <ChevronDown className="size-5 shrink-0 text-gold-600 transition group-open:rotate-180" />
          </summary>
          <p className="pb-5 text-[15px] leading-relaxed text-muted">
            {f.a}
            {f.link && (
              <>
                {" "}
                <Link href={f.link.href} className="font-semibold text-green-700 underline underline-offset-2">
                  {f.link.label}
                </Link>
              </>
            )}
          </p>
        </details>
      ))}
      {withSchema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}
    </div>
  );
}
