"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Asks the server for news once a minute while the page is on screen, and when the reader comes back to it. */
export function Refresh() {
  const router = useRouter();
  useEffect(() => {
    const look = () => { if (document.visibilityState === "visible") router.refresh(); };
    const timer = setInterval(look, 60_000);
    document.addEventListener("visibilitychange", look);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", look); };
  }, [router]);
  return null;
}
