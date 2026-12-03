import Link from "next/link";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "./cta";
import { site, whatsappLink } from "@/lib/site";

export function FloatingCta() {
  return (
    <>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden print:!hidden size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg ring-4 ring-white transition hover:scale-105 lg:flex"
      >
        <WhatsAppIcon className="size-7" />
      </a>

      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 print:hidden border-t border-line bg-white/95 p-2 backdrop-blur lg:hidden"
      >
        <div className="grid grid-cols-3 gap-2 text-sm font-semibold">
          <a href={site.phone.href} className="flex h-12 items-center justify-center gap-2 rounded-lg border border-green-700 text-green-700">
            <Phone className="size-4" /> Call
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#1f9d55] text-white"
          >
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
          <Link href="/hajj-packages-2027" className="flex h-12 items-center justify-center rounded-lg bg-green-800 text-white">
            See prices
          </Link>
        </div>
      </nav>
    </>
  );
}
