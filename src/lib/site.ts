/** Business details. Everything that is blank here is hidden on the site, never faked. */
const clean = (v?: string) => (v ?? "").trim();

export const site = {
  name: "SaudiTaxiKSA",
  url: clean(process.env.NEXT_PUBLIC_SITE_URL).replace(/\/$/, "") || "http://localhost:3000",
  /** International format, digits only, e.g. 9665XXXXXXXX */
  whatsapp: clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/\D/g, ""),
  email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  /** Registered company name, commercial registration and TGA licence: shown in the footer once set. */
  legalName: clean(process.env.NEXT_PUBLIC_LEGAL_NAME),
  crNumber: clean(process.env.NEXT_PUBLIC_CR_NUMBER),
  tgaLicence: clean(process.env.NEXT_PUBLIC_TGA_LICENCE),
};

/** The same number takes calls and WhatsApp messages. Easy to read, e.g. +966 58 017 3298 */
export const phoneText = site.whatsapp && `+${site.whatsapp}`.replace(/^\+966(\d{2})(\d{3})(\d{4})$/, "+966 $1 $2 $3");
export const telLink = `tel:+${site.whatsapp}`;

export function waLink(text: string, number = site.whatsapp) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
