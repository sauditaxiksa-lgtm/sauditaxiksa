import Image from "next/image";
import { photos, type PhotoId } from "@/content/photos";
import type { Locale } from "@/content/places";

/** Fills its box; the box sets the shape through className. */
export function Photo({ id, locale = "en", className = "", sizes, preload, decorative }: { id: PhotoId; locale?: Locale; className?: string; sizes: string; preload?: boolean; decorative?: boolean }) {
  const p = photos[id];
  return (
    <span className={`relative block overflow-hidden bg-mist ${className}`}>
      <Image src={p.src} alt={decorative ? "" : p[locale]} fill sizes={sizes} preload={preload} fetchPriority={preload ? "high" : undefined} placeholder="blur" className="object-cover" />
    </span>
  );
}
