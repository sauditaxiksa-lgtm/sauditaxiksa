import { login } from "@/lib/admin-actions";
import { adminConfigured } from "@/lib/auth";
export default async function Page({ searchParams }: PageProps<"/admin/login">) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto max-w-sm px-5 py-24">
      <h1 className="text-3xl text-brand">Office sign in</h1>
      {adminConfigured() ? (
        <form action={login} className="mt-8 grid gap-4">
          <div><label className="label" htmlFor="password">Password</label><input id="password" name="password" type="password" required autoFocus autoComplete="current-password" className="field" /></div>
          {error && <p role="alert" className="font-medium text-alert">{error === "limit" ? "Too many attempts. Wait 15 minutes." : "That password is not correct."}</p>}
          <button className="btn btn-blue">Sign in</button>
        </form>
      ) : <p className="mt-6">Set ADMIN_PASSWORD (10 characters or more) and SESSION_SECRET (32 or more) in the environment, then restart. The office stays closed until then.</p>}
    </main>
  );
}
