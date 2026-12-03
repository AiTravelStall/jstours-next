import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
      <span className="relative block size-10 shrink-0 sm:size-11 overflow-hidden rounded-full ring-2 ring-gold-500/60">
        <Image src="/images/logo.jpg" alt="" fill sizes="44px" className="scale-110 object-cover" priority />
      </span>
      <span className="leading-tight">
        <span className={`block whitespace-nowrap text-[15px] font-bold tracking-wide ${tone === "light" ? "text-white" : "text-green-800"}`}>
          J.S. TOURS &amp; TRAVELS
        </span>
        <span className={`hidden text-xs sm:block ${tone === "light" ? "text-gold-400" : "text-gold-600"}`}>{site.tagline}</span>
      </span>
    </Link>
  );
}
