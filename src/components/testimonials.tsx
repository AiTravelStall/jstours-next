import Image from "next/image";
import { Quote } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { groupPhotos, testimonials, type Photo } from "@/lib/testimonials";

/**
 * Pilgrim testimonials. Renders nothing until testimonials are added in src/lib/testimonials.ts.
 * No Review schema: Google ignores reviews a business publishes about itself.
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="bg-ivory py-14 lg:py-24">
      <div className="container-x">
        <SectionHeading
          title={
            <>
              In the words of our <em>Hujjaj</em>
            </>
          }
        />
        <ul className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name + t.year} className="flex flex-col rounded-2xl border border-line bg-white p-6">
              <Quote className="size-7 text-gold-500" />
              <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-ink">{t.quote}</blockquote>
              <div className="mt-5 flex items-center gap-3">
                {t.photo && (
                  <Image src={t.photo} alt={`${t.name}, ${t.city}`} width={48} height={48} className="size-12 rounded-full object-cover" />
                )}
                <p className="text-sm">
                  <strong className="block text-green-900">{t.name}</strong>
                  <span className="text-muted">
                    {t.city} · Hajj {t.year}
                  </span>
                </p>
              </div>
              {t.video && (
                <a href={t.video} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-green-700 underline underline-offset-2">
                  Watch the video
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A photo grid. Renders nothing when there are no photos. */
export function PhotoGallery({ title, photos }: { title: React.ReactNode; photos: Photo[] }) {
  if (photos.length === 0) return null;
  return (
    <section className="py-14 lg:py-24">
      <div className="container-x">
        <SectionHeading title={title} />
        <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-3 md:gap-4">
          {photos.map((p) => (
            <li key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function GroupPhotos() {
  return (
    <PhotoGallery
      title={
        <>
          Our past <em>groups</em>
        </>
      }
      photos={groupPhotos}
    />
  );
}
