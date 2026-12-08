import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "./json-ld";
import { StarPattern } from "./ornaments";
import { SiteImage } from "./site-image";
import type { ImageKey } from "@/lib/images";
import { site } from "@/lib/site";

export type Crumb = { name: string; href: string };

export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  children,
  image,
}: {
  crumbs: Crumb[];
  /** Optional header image: beside the text on desktop, below it on phones. */
  image?: ImageKey;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  const all = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <section className="relative overflow-hidden bg-luxe text-white">
      <StarPattern id="page-hero-pattern" className="pointer-events-none absolute inset-0 text-gold-400/[0.08]" />
      <div className={`container-x relative py-14 lg:py-20 ${image ? "lg:grid lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-12" : ""}`}>
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/75">
              {all.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="size-3.5 text-gold-400" />}
                  {i < all.length - 1 ? (
                    <Link href={c.href} className="hover:text-white">
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          {eyebrow && <p className="mt-8 text-[13px] font-semibold uppercase tracking-[0.08em] text-gold-400">{eyebrow}</p>}
          <h1 className={`${eyebrow ? "mt-3" : "mt-8"} max-w-3xl text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl`}>
            {title}
          </h1>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>}
          {children}
        </div>
        {image && (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border-2 border-gold-400/70 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] lg:mt-0">
            <SiteImage name={image} preload sizes="(min-width: 1024px) 520px, 100vw" />
          </div>
        )}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: `${site.url}${c.href === "/" ? "" : c.href}`,
          })),
        }}
      />
    </section>
  );
}
