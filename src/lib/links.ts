import type { Locale } from "@/content/places";

/** Address of a page in the given language. Every address ends with a slash, before any query. */
export function href(locale: Locale, path: string) {
  const at = path.search(/[?#]/), p = at < 0 ? path : path.slice(0, at), rest = at < 0 ? "" : path.slice(at);
  return `${locale === "ar" ? "/ar" : ""}${p}`.replace(/\/*$/, "/") + rest;
}
