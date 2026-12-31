"use client";
import { useEffect } from "react";
import type { Locale } from "@/content/places";
import { markViewed } from "@/lib/shelf";
import { SaveButton } from "./SaveButton";
import { ShareButton } from "./ShareButton";

/** Save and share at the top of a page. Also remembers that the page was opened. */
export function PageActions({ path, name, locale }: { path: string; name: string; locale: Locale }) {
  useEffect(() => markViewed(path), [path]);
  return (
    <div className="no-print flex gap-2">
      <SaveButton path={path} name={name} locale={locale} />
      <ShareButton locale={locale} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/50 px-4 text-[.95rem] text-white hover:bg-white hover:text-brand" />
    </div>
  );
}
