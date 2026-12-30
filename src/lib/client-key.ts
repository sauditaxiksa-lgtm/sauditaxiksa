import "server-only";
import { createHash } from "node:crypto";
/** Cloudflare sets cf-connecting-ip itself, so a visitor cannot fake it. Hashed address for rate limits, so no raw IP address is stored. */
export function clientKey(h: Headers) {
  const ip = h.get("cf-connecting-ip") ?? h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  return createHash("sha256").update(`${process.env.SESSION_SECRET ?? ""}:${ip}`).digest("hex").slice(0, 32);
}
