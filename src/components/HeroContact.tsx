import { dicts } from "@/content/dict";
import type { Locale } from "@/content/places";
import { phoneText, site, telLink, waLink } from "@/lib/site";

export const WaIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.600-6.100c-.3-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100a6.800 6.800 0 0 1-3.400-3c-.2-.4.2-.4.6-1.200.1-.200 0-.3 0-.5l-.8-1.800c-.2-.500-.4-.400-.6-.400h-.5a1 1 0 0 0-.7.300c-.8.800-1 1.800-.7 2.900.3 1 1 2 1.200 2.200a10 10 0 0 0 5.600 3.900c1.300.2 2.400-.3 2.900-1.100.2-.4.2-.9.1-1l-.5-.3Z" /></svg>
);

/** WhatsApp and call buttons for the top of a page. `about` names the trip in the message, `solid` is for pages without another main button there. */
export function HeroContact({ locale, about, solid, className = "mt-7" }: { locale: Locale; about?: string; solid?: boolean; className?: string }) {
  if (!site.whatsapp) return null;
  const t = dicts[locale], look = `btn text-lg max-sm:w-full ${solid ? "btn-white" : "border-2 border-white text-white hover:bg-white hover:text-brand"}`;
  return (
    <div className={`no-print flex flex-wrap gap-3 ${className}`}>
      <a className={look} href={waLink(about ? `${t.waText} (${about})` : t.waText)}><WaIcon size={24} />{t.waShort}</a>
      <a className={look} href={telLink}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true" className="shrink-0"><path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" /></svg>
        <span>{t.call} <span dir="ltr" className="whitespace-nowrap">{phoneText}</span></span>
      </a>
    </div>
  );
}
