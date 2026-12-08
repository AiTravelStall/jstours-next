import Image from "next/image";
import { images, type ImageKey } from "@/lib/images";

/**
 * A guide image filling its (relative, sized) parent, cropped around its subject.
 * Images whose people could be mistaken for a real J.S. Tours group or camp get an "Illustration" label.
 */
export function SiteImage({
  name,
  sizes,
  preload = false,
  className = "",
}: {
  name: ImageKey;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const img = images[name];
  return (
    <>
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes={sizes}
        preload={preload}
        className={`object-cover ${className}`}
        style={{ objectPosition: img.position }}
      />
      {"label" in img && img.label && (
        <span className="absolute bottom-2 right-2 rounded bg-black/55 px-2 py-0.5 text-sm text-white/90">Illustration</span>
      )}
    </>
  );
}
