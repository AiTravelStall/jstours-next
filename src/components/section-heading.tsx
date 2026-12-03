import type { ReactNode } from "react";

/**
 * Two-tone heading from the template: wrap highlighted words in <em>.
 * e.g. <SectionHeading title={<><em>Premium</em> Hajj, Closest to the <em>Haramain</em></>} />
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
}) {
  const center = align === "center";
  const dark = tone === "dark";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p
          className={`mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] ${dark ? "text-gold-400" : "text-gold-600"}`}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        className={`text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl [&_em]:not-italic ${
          dark ? "text-white [&_em]:text-gold-gradient" : "text-ink [&_em]:text-green-700"
        }`}
      >
        {title}
      </Tag>
      {intro && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>{intro}</p>
      )}
    </div>
  );
}
