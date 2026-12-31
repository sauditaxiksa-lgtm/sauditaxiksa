import Link from "next/link";
import type { PhotoId } from "@/content/photos";
import type { Locale } from "@/content/places";
import { Photo } from "./Photo";
import { SaveButton } from "./SaveButton";

/** Photo tile with its name on it. The tile takes the height of its grid cell. */
export function PhotoCard({ href, photo, label, large, locale = "en" }: { href: string; photo: PhotoId; label: string; large?: boolean; locale?: Locale }) {
  return (
    <div className="relative h-full">
    <Link href={href} className={`group relative block h-full overflow-hidden rounded-xl ${large ? "min-h-64" : "min-h-40 sm:min-h-52"}`}>
      <Photo id={photo} locale={locale} decorative sizes={large ? "(min-width: 62rem) 38rem, 100vw" : "(min-width: 62rem) 19rem, 50vw"} className="absolute! inset-0" />
      <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-brand/85 to-transparent to-55%" />
      <span className={`absolute inset-x-4 bottom-3 font-medium text-white group-hover:underline ${large ? "text-3xl" : "text-lg"}`}>{label}</span>
    </Link>
    <div className="absolute end-2.5 top-2.5"><SaveButton path={href.replace(/^\/ar(?=\/)/, "")} name={label} locale={locale} round /></div>
    </div>
  );
}
