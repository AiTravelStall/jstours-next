import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { site, whatsappLink } from "@/lib/site";

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.52A11.33 11.33 0 0 0 12.04.64C5.76.64.65 5.75.65 12.03c0 2.01.52 3.97 1.52 5.69L.55 23.64l6.05-1.59a11.36 11.36 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.34-8.06z" />
    </svg>
  );
}

const base = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition";

export function WhatsAppButton({
  message,
  children = "WhatsApp us",
  className = "",
}: {
  message?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-[#15803d] text-white hover:bg-[#116b33] ${className}`}
    >
      <WhatsAppIcon className="size-4 shrink-0" /> {children}
    </a>
  );
}

export function CallButton({
  variant = "outline",
  children,
  className = "",
}: {
  variant?: "outline" | "outline-light";
  children?: ReactNode;
  className?: string;
}) {
  const styles =
    variant === "outline-light"
      ? "border border-white/60 text-white hover:bg-white hover:text-green-800"
      : "border border-green-700 text-green-700 hover:bg-green-700 hover:text-white";
  return (
    <a href={site.phone.href} className={`${base} ${styles} ${className}`}>
      <Phone className="size-4" /> {children ?? `Call ${site.phone.label}`}
    </a>
  );
}

export const packageWhatsAppMessage = (name: string) =>
  `Assalamu alaikum, please send me details of the Hajj 2027 ${name} package.`;
