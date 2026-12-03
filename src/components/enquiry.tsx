"use client";

import { createContext, useActionState, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, Loader2, MessageCircle, X } from "lucide-react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { packages } from "@/lib/packages";
import { site, whatsappLink } from "@/lib/site";
import { readUtm, track } from "@/lib/track";

type Ctx = { open: (packageSlug?: string) => void };
const EnquiryContext = createContext<Ctx | null>(null);

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return ctx;
}

type Session = { id: number; slug?: string; openedAt: number; page: string; utm: ReturnType<typeof readUtm> };

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [session, setSession] = useState<Session>({ id: 0, openedAt: 0, page: "", utm: {} });

  const open = useCallback((packageSlug?: string) => {
    setSession((s) => ({
      id: s.id + 1,
      slug: packageSlug,
      openedAt: Date.now(),
      page: window.location.href,
      utm: readUtm(),
    }));
    dialogRef.current?.showModal();
  }, []);

  return (
    <EnquiryContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="enquiry-title"
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-0 text-ink shadow-2xl"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <EnquiryForm key={session.id} session={session} onClose={() => dialogRef.current?.close()} />
      </dialog>
    </EnquiryContext.Provider>
  );
}

const initial: EnquiryState = { status: "idle" };

function EnquiryForm({ session, onClose }: { session: Session; onClose: () => void }) {
  const [slug, setSlug] = useState(session.slug ?? "");
  const [state, action, pending] = useActionState(async (prev: EnquiryState, formData: FormData) => {
    const result = await submitEnquiry(prev, formData);
    if (result.status === "success") {
      track("form_submit", { form_name: "enquiry", package_slug: String(formData.get("package") ?? "") });
    }
    return result;
  }, initial);
  const pkg = packages.find((p) => p.slug === slug);

  return (
    <div className="relative">
      <div className="bg-luxe px-6 pb-5 pt-6 text-white">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-2 top-2 flex size-11 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
          aria-label="Close"
        >
          <X className="size-5" />
        </button>
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gold-400">Hajj 2027</p>
        <h2 id="enquiry-title" className="mt-1 text-xl font-bold">
          Enquire about Hajj 2027
        </h2>
        <p className="mt-1 text-sm text-white/75">We reply the same day.</p>
      </div>

      {state.status === "success" ? (
        <div className="px-6 py-8 text-center">
          <CheckCircle2 className="mx-auto size-12 text-green-600" />
          <h3 className="mt-3 text-lg font-bold text-green-800">Thank you.</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            Yasin Sharieff from J.S. Tours will call you within one working day. For a faster reply, WhatsApp us on{" "}
            {site.phone.label}.
            {state.email && (
              <>
                {" "}
                We&apos;ve also emailed the package details to <strong className="text-ink">{state.email}</strong>.
              </>
            )}
          </p>
          <a
            href={whatsappLink(`Assalamu alaikum, please send me details of the Hajj 2027 ${pkg ? `${pkg.name} package` : "packages"}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1f9d55] px-5 py-3 text-sm font-semibold text-white hover:bg-[#188a49]"
          >
            <MessageCircle className="size-4" /> WhatsApp us
          </a>
        </div>
      ) : (
        <form action={action} className="space-y-4 px-6 py-6">
          <input type="hidden" name="form" value="enquiry" />
          <input type="hidden" name="page" value={session.page} />
          <input type="hidden" name="startedAt" value={session.openedAt} />
          <input type="hidden" name="utmSource" value={session.utm.utmSource ?? ""} />
          <input type="hidden" name="utmMedium" value={session.utm.utmMedium ?? ""} />
          <input type="hidden" name="utmCampaign" value={session.utm.utmCampaign ?? ""} />
          <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <Field label="Your name">
            <input name="name" type="text" autoComplete="name" required placeholder="Full name" className={inputClass} />
          </Field>
          <Field label="WhatsApp number">
            <input name="phone" type="tel" autoComplete="tel" required placeholder="+91 98450 00000" className={inputClass} />
          </Field>
          <div className="grid grid-cols-[1fr_7rem] gap-3">
            <Field label="Package">
              <select name="package" value={slug} onChange={(e) => setSlug(e.target.value)} className={inputClass}>
                <option value="">Not sure yet</option>
                {packages.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Travellers">
              <select name="travellers" defaultValue="2" className={inputClass}>
                {["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Email (optional)">
            <input name="email" type="email" autoComplete="email" placeholder="you@example.com" className={inputClass} />
          </Field>

          {state.status === "error" && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-green-700 py-3 font-semibold text-white transition hover:bg-green-800 disabled:opacity-70"
          >
            {pending && <Loader2 className="size-4 animate-spin" />}
            {pending ? "Sending…" : "Send enquiry"}
          </button>
          <p className="text-center text-sm text-muted">Add your email and we&apos;ll send the package details and prices.</p>
        </form>
      )}
    </div>
  );
}

const inputClass =
  "w-full min-h-11 rounded-lg border border-line bg-mint-50/50 px-3.5 py-2.5 text-base outline-none transition placeholder:text-muted/60 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-600/20";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      {children}
    </label>
  );
}

export function EnquiryButton({
  packageSlug,
  children = "Enquire now",
  variant = "primary",
  className = "",
}: {
  packageSlug?: string;
  children?: ReactNode;
  variant?: "primary" | "gold" | "outline" | "outline-light";
  className?: string;
}) {
  const { open } = useEnquiry();
  const styles = {
    primary: "bg-green-700 text-white hover:bg-green-800",
    gold: "bg-gold-metal hover:brightness-105",
    outline: "border border-green-700 text-green-700 hover:bg-green-700 hover:text-white",
    "outline-light": "border border-white/60 text-white hover:bg-white hover:text-green-800",
  }[variant];
  return (
    <button
      type="button"
      onClick={() => open(packageSlug)}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${styles} ${className}`}
    >
      {children}
    </button>
  );
}
