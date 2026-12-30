import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "stk_admin";
const HOURS = 12;

/** Admin stays closed until both values are set to something of reasonable length. */
export function adminConfigured() {
  return (process.env.ADMIN_PASSWORD?.length ?? 0) >= 10 && (process.env.SESSION_SECRET?.length ?? 0) >= 32;
}
// Including the password means changing it signs everyone out.
const sign = (v: string) =>
  createHmac("sha256", `${process.env.SESSION_SECRET}:${process.env.ADMIN_PASSWORD}`).update(v).digest("hex");
const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

export const passwordMatches = (p: string) => adminConfigured() && same(p, process.env.ADMIN_PASSWORD!);

export async function startSession() {
  const exp = String(Date.now() + HOURS * 3600_000);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: HOURS * 3600,
  });
}
export async function endSession() {
  (await cookies()).delete(COOKIE);
}
export async function isAdmin() {
  if (!adminConfigured()) return false;
  const [exp, sig] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  return !!exp && !!sig && same(sig, sign(exp)) && Number(exp) > Date.now();
}
/** Call at the top of every admin page and every admin action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login/");
}
