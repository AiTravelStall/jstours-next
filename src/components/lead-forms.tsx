"use client";

import { useRouter } from "next/navigation";
import { useActionState, useRef, type ReactNode } from "react";
import { Download, Loader2 } from "lucide-react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { guide } from "@/lib/hajj-guide";
import { markConversion, readUtm, track } from "@/lib/track";

const initial: EnquiryState = { status: "idle" };

/**
 * Wraps the enquiry server action for a form: adds the page, UTM fields and fill-time stamp at submit,
 * and on success either sends the visitor to /thank-you (which fires the conversion) or calls onSuccess.
 */
export function useLeadAction(form: string, onSuccess?: (formData: FormData) => void) {
  const router = useRouter();
  const startedAt = useRef(0);
  const [state, action, pending] = useActionState(async (prev: EnquiryState, formData: FormData) => {
    formData.set("form", form);
    formData.set("page", window.location.href);
    formData.set("startedAt", String(startedAt.current));
    for (const [k, v] of Object.entries(readUtm())) if (v) formData.set(k, v);
    const result = await submitEnquiry(prev, formData);
    if (result.status === "success") {
      if (onSuccess) onSuccess(formData);
      else {
        markConversion(form, String(formData.get("package") ?? "") || undefined);
        router.push("/thank-you");
      }
    }
    return result;
  }, initial);
  // Bots submit instantly; the server rejects anything sent within 2.5s of the first interaction.
  const onFirstInput = () => {
    if (!startedAt.current) startedAt.current = Date.now();
  };
  return { state, action, pending, onFirstInput };
}

export const inputClass =
  "w-full min-h-11 rounded-lg border border-line bg-white px-3.5 py-2.5 text-base text-ink outline-none transition placeholder:text-muted focus:border-green-600 focus:ring-2 focus:ring-green-600/20";

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      {children}
    </label>
  );
}

function Honeypot() {
  return <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />;
}

function SubmitButton({ pending, tone = "light", children }: { pending: boolean; tone?: "light" | "dark"; children: ReactNode }) {
  const colors = tone === "dark" ? "bg-gold-metal hover:brightness-105" : "bg-green-700 text-white hover:bg-green-800";
  return (
    <button
      type="submit"
      disabled={pending}
      className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold transition disabled:opacity-70 ${colors}`}
    >
      {pending && <Loader2 className="size-4 animate-spin" />}
      {pending ? "Sending…" : children}
    </button>
  );
}

function ErrorMessage({ state }: { state: EnquiryState }) {
  return state.status === "error" ? (
    <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
      {state.message}
    </p>
  ) : null;
}

/** Name, phone and best time to call. Sends the visitor to /thank-you on success. */
export function CallbackForm() {
  const { state, action, pending, onFirstInput } = useLeadAction("callback");
  return (
    <form action={action} onInput={onFirstInput} className="space-y-4" aria-label="Request a call back">
      <Honeypot />
      <Field label="Your name">
        <input name="name" type="text" autoComplete="name" required placeholder="Full name" className={inputClass} />
      </Field>
      <Field label="Phone number">
        <input name="phone" type="tel" autoComplete="tel" required placeholder="+91 98450 00000" className={inputClass} />
      </Field>
      <Field label="Best time to call">
        <select name="bestTime" defaultValue="Any time" className={inputClass}>
          {["Any time", "Morning", "Afternoon", "Evening"].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <ErrorMessage state={state} />
      <SubmitButton pending={pending}>Request a call back</SubmitButton>
    </form>
  );
}

/** Name and WhatsApp number for the free Hajj guide. Shows the PDF link on success. */
export function GuideForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { state, action, pending, onFirstInput } = useLeadAction("guide", () => {
    track("guide_download", { form_name: "guide" });
    track("form_submit", { form_name: "guide" });
  });
  const label = tone === "dark" ? "[&_label>span]:text-white/85" : "";

  if (state.status === "success") {
    return (
      <div className={`rounded-2xl p-6 ${tone === "dark" ? "bg-white/10 text-white" : "bg-mint-50"}`}>
        <p className="text-lg font-bold">JazakAllah khair. Your guide is ready.</p>
        <a
          href={guide.pdf}
          download
          className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-lg bg-gold-metal px-6 py-3 font-semibold"
        >
          <Download className="size-4" /> Download the guide (PDF)
        </a>
      </div>
    );
  }

  return (
    <form action={action} onInput={onFirstInput} className={`grid gap-4 sm:grid-cols-2 ${label}`} aria-label="Get the free Hajj guide">
      <Honeypot />
      <Field label="Your name">
        <input name="name" type="text" autoComplete="name" required placeholder="Full name" className={inputClass} />
      </Field>
      <Field label="WhatsApp number">
        <input name="phone" type="tel" autoComplete="tel" required placeholder="+91 98450 00000" className={inputClass} />
      </Field>
      <div className="sm:col-span-2">
        <ErrorMessage state={state} />
        <div className="mt-1">
          <SubmitButton pending={pending} tone={tone}>
            Get the free guide
          </SubmitButton>
        </div>
      </div>
    </form>
  );
}

/** Name, WhatsApp number and interest (Hajj 2028 or Umrah). Sends the visitor to /thank-you on success. */
export function InterestForm({ tone = "light", compact = false }: { tone?: "light" | "dark"; compact?: boolean }) {
  const { state, action, pending, onFirstInput } = useLeadAction("interest");
  const label = tone === "dark" ? "[&_label>span]:text-white/85" : "";
  return (
    <form
      action={action}
      onInput={onFirstInput}
      className={`grid gap-3 ${compact ? "" : "sm:grid-cols-3 sm:items-end"} ${label}`}
      aria-label="Register interest in Hajj 2028 or Umrah"
    >
      <Honeypot />
      <Field label="Your name">
        <input name="name" type="text" autoComplete="name" required placeholder="Full name" className={inputClass} />
      </Field>
      <Field label="WhatsApp number">
        <input name="phone" type="tel" autoComplete="tel" required placeholder="+91 98450 00000" className={inputClass} />
      </Field>
      <Field label="Interested in">
        <select name="interest" defaultValue="Hajj 2028" className={inputClass}>
          {["Hajj 2028", "Umrah", "Hajj 2028 and Umrah"].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <div className={compact ? "" : "sm:col-span-3"}>
        <ErrorMessage state={state} />
        <div className="mt-1">
          <SubmitButton pending={pending} tone={tone}>
            Keep me informed
          </SubmitButton>
        </div>
      </div>
    </form>
  );
}
