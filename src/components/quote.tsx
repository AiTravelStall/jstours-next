"use client";

import { createContext, useActionState, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, Loader2, MessageCircle, X } from "lucide-react";
import { requestQuote, type QuoteState } from "@/app/actions/quote";
import { packages } from "@/lib/packages";
import { whatsappLink } from "@/lib/site";

type Ctx = { open: (packageSlug?: string) => void };
const QuoteContext = createContext<Ctx | null>(null);

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside <QuoteProvider>");
  return ctx;
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [slug, setSlug] = useState<string | undefined>();
  const [session, setSession] = useState(0);
  const [openedAt, setOpenedAt] = useState(0);
  const [page, setPage] = useState("");

  const open = useCallback((packageSlug?: string) => {
    setSlug(packageSlug);
    setSession((s) => s + 1);
    setOpenedAt(Date.now());
    setPage(window.location.href);
    dialogRef.current?.showModal();
  }, []);

  return (
    <QuoteContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="quote-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-0 text-ink shadow-2xl"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <QuoteForm key={session} slug={slug} startedAt={openedAt} page={page} onClose={() => dialogRef.current?.close()} />
      </dialog>
    </QuoteContext.Provider>
  );
}

const initial: QuoteState = { status: "idle" };

function QuoteForm({
  slug,
  startedAt,
  page,
  onClose,
}: {
  slug?: string;
  startedAt: number;
  page: string;
  onClose: () => void;
}) {
  const [state, action, pending] = useActionState(requestQuote, initial);
  const pkg = packages.find((p) => p.slug === slug);

  return (
    <div className="relative">
      <div className="bg-luxe px-6 pb-5 pt-6 text-white">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white"
          aria-label="Close"
        >
          <X className="size-5" />
        </button>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Hajj 2027</p>
        <h2 id="quote-title" className="mt-1 text-xl font-bold">
          Request Quotation
        </h2>
        <p className="mt-1 text-sm text-white/75">{pkg ? pkg.name : "All Hajj 2027 packages"}</p>
      </div>

      {state.status === "success" ? (
        <div className="px-6 py-8 text-center">
          <CheckCircle2 className="mx-auto size-12 text-green-600" />
          <h3 className="mt-3 text-lg font-bold text-green-800">JazakAllah Khair!</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {state.email ? (
              <>
                We&apos;ve emailed the package details to <strong className="text-ink">{state.email}</strong>.{" "}
              </>
            ) : null}
            Our team will call you shortly with your personalised quotation.
          </p>
          <a
            href={whatsappLink(`Assalamu Alaikum, I just requested a quotation for ${pkg ? pkg.name : "Hajj 2027"}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1f9d55] px-5 py-3 text-sm font-semibold text-white hover:bg-[#188a49]"
          >
            <MessageCircle className="size-4" /> Continue on WhatsApp
          </a>
        </div>
      ) : (
        <form action={action} className="space-y-4 px-6 py-6">
          <input type="hidden" name="package" value={slug ?? ""} />
          <input type="hidden" name="page" value={page} />
          <input type="hidden" name="startedAt" value={startedAt} />
          <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <Field label="Full Name" name="name" type="text" autoComplete="name" placeholder="Your full name" />
          <Field label="Email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
          <Field label="Phone Number" name="phone" type="tel" autoComplete="tel" placeholder="+91 98450 00000" />

          {state.status === "error" && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 py-3 font-semibold text-white transition hover:bg-green-800 disabled:opacity-70"
          >
            {pending && <Loader2 className="size-4 animate-spin" />}
            {pending ? "Sending…" : "Get My Quotation"}
          </button>
          <p className="text-center text-xs text-muted">
            We&apos;ll email you the package details instantly. Your information stays private.
          </p>
        </form>
      )}
    </div>
  );
}

function Field(props: { label: string; name: string; type: string; autoComplete: string; placeholder: string }) {
  const { label, ...rest } = props;
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      <input
        {...rest}
        required
        className="w-full rounded-lg border border-line bg-mint-50/50 px-3.5 py-2.5 text-[15px] outline-none transition placeholder:text-muted/60 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-600/20"
      />
    </label>
  );
}

export function QuoteButton({
  packageSlug,
  children = "Request Quotation",
  variant = "primary",
  className = "",
}: {
  packageSlug?: string;
  children?: ReactNode;
  variant?: "primary" | "gold" | "outline" | "outline-light";
  className?: string;
}) {
  const { open } = useQuote();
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
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${styles} ${className}`}
    >
      {children}
    </button>
  );
}
