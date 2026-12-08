"use client";

import { usePathname } from "next/navigation";
import { InterestForm } from "./lead-forms";

// /faq and /about already show this form in the page, so the footer copy stays hidden there.
const pagesWithOwnForm = ["/faq", "/about"];

export function FooterInterest() {
  const pathname = usePathname();
  if (pagesWithOwnForm.includes(pathname)) return null;
  return (
    <div className="relative border-t border-white/10">
      <div className="container-x grid gap-5 py-8 lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-10">
        <div>
          <h2 className="text-lg font-bold text-white">Planning Hajj 2028 or Umrah?</h2>
          <p className="mt-1 text-[15px]">We&apos;ll WhatsApp you when dates and packages are announced.</p>
        </div>
        <InterestForm tone="dark" />
      </div>
    </div>
  );
}
