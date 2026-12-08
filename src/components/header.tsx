"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { WhatsAppButton } from "./cta";
import { Logo } from "./logo";
import { packages } from "@/lib/packages";
import { inr, nav, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]) && !href.includes("#"));

  return (
    <header className="sticky top-0 z-40 print:hidden">
      <div className="relative hidden bg-green-950 text-sm text-white/80 md:block">
        <div className="gold-hairline absolute inset-x-0 bottom-0" />
        <div className="container-x flex h-9 items-center justify-between gap-4">
          <p className="flex items-center gap-2">
            <ShieldCheck className="size-3.5 shrink-0 text-gold-400" />
            Govt. of India approved Hajj Group Organiser for Haj 2027 ·{" "}
            <span className="text-gold-400">Reg. No. {site.registration.short}</span>
          </p>
          <p className="hidden text-gold-400 lg:block">Last date to book: {site.bookBy}</p>
        </div>
      </div>

      <div className={`border-b bg-white/95 backdrop-blur transition-shadow ${scrolled ? "border-line shadow-sm" : "border-transparent"}`}>
        <div className="container-x flex h-16 items-center justify-between gap-2 min-[360px]:gap-4 lg:h-[72px]">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 text-[14px] font-medium">
              {nav.map((item) =>
                item.href === "/hajj-packages-2027" ? (
                  <li key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      className={`flex items-center gap-1 rounded-md px-3 py-2 transition hover:text-green-700 ${isActive(item.href) ? "text-green-700" : "text-ink"}`}
                    >
                      {item.label}
                      <ChevronDown className="size-4 transition group-hover:rotate-180" />
                    </Link>
                    <div className="invisible absolute left-0 top-full w-80 translate-y-1 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <ul className="rounded-xl border border-line bg-white p-2 shadow-card">
                        {packages.map((p) => (
                          <li key={p.slug}>
                            <Link href={`/hajj-packages-2027/${p.slug}`} className="block rounded-lg px-3 py-2.5 hover:bg-mint-50">
                              <span className="block font-semibold text-green-800">{p.name}</span>
                              <span className="block text-sm text-muted">
                                {p.duration} · from {inr(p.prices.quad)}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`rounded-md px-3 py-2 transition hover:text-green-700 ${isActive(item.href) ? "text-green-700" : "text-ink"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-1 min-[360px]:gap-2">
            <span className="hidden md:block">
              <WhatsAppButton>WhatsApp</WhatsAppButton>
            </span>
            <a
              href={site.phone.href}
              className="hidden min-h-11 items-center gap-2 rounded-lg border border-green-700 px-4 text-sm font-semibold text-green-700 transition hover:bg-green-700 hover:text-white xl:inline-flex"
            >
              <Phone className="size-4" /> Call {site.phone.label}
            </a>
            <a
              href={site.phone.href}
              aria-label={`Call ${site.phone.label}`}
              className="flex size-11 items-center justify-center rounded-lg text-green-800 xl:hidden"
            >
              <Phone className="size-5" />
            </a>
            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-lg text-green-800 lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile" className="border-t border-line bg-white lg:hidden" onClick={(e) => (e.target as HTMLElement).closest("a") && setMenuOpen(false)}>
            <ul className="container-x py-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-lg px-2 py-3 font-medium text-ink hover:bg-mint-50">
                    {item.label}
                  </Link>
                  {item.href === "/hajj-packages-2027" && (
                    <ul className="mb-2 ml-3 border-l border-line pl-3">
                      {packages.map((p) => (
                        <li key={p.slug}>
                          <Link href={`/hajj-packages-2027/${p.slug}`} className="block py-2 text-sm text-muted hover:text-green-700">
                            {p.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
