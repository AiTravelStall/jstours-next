import Image from "next/image";
import { Building2 } from "lucide-react";
import type { Hotel } from "@/lib/packages";

/**
 * A hotel's official exterior photo, cropped to fill its box, with the rights holder credited.
 * Aziziya has no photo until the building is confirmed, so it gets a neutral labelled panel instead.
 */
export function HotelPhoto({ hotel, sizes }: { hotel: Hotel; sizes: string }) {
  if (!hotel.photo) {
    return (
      <div className="flex size-full flex-col items-center justify-center gap-2 bg-luxe p-6 text-center text-white">
        <Building2 className="size-8 text-gold-400" aria-hidden="true" />
        <p className="font-semibold">{hotel.name}</p>
        <p className="text-sm text-white/75">Building to be confirmed</p>
      </div>
    );
  }
  return (
    <>
      <Image
        src={hotel.photo.src}
        alt={hotel.photo.alt}
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: hotel.photo.position }}
      />
      <span className="absolute bottom-2 right-2 rounded bg-black/55 px-2 py-0.5 text-sm text-white/90">
        Photo: {hotel.photo.credit}
      </span>
    </>
  );
}
