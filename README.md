# SaudiTaxiKSA

Booking website and office dashboard. Next.js 16, TypeScript, Tailwind 4, libSQL (SQLite) database.

## Run it

    npm install
    npm run dev

Site: http://localhost:3000, Arabic: http://localhost:3000/ar/, office: http://localhost:3000/admin/. The office password is `ADMIN_PASSWORD` in `.env.local`.

## Where to change things

| What | File |
| --- | --- |
| WhatsApp, email, company name, CR, TGA licence, site address | `.env.local` (all options in `.env.example`) |
| Published prices | `src/content/prices.ts` |
| Route pages | `src/content/routes.ts`, `src/content/routes-more.ts` |
| Location pages | `src/content/locations.ts` |
| Vehicle pages | `src/content/vehicle-pages.ts` |
| Service pages | `src/content/services.ts` |
| Private-only rule (no trips inside one city or under 50 km) | `tooClose` in `src/content/places.ts` |
| Country corridors | `src/content/corridors.ts` |
| Airports | `src/content/airports.ts` |
| Vehicle classes | `src/content/vehicles.ts` |
| Cities, distances | `src/content/places.ts` |
| Arabic text of the route, location, airport, corridor, vehicle and service pages | `src/content/ar/` |
| Titles and text of the list, company and legal pages | `src/content/pages.ts` (English), `src/content/ar/pages.ts` (Arabic) |
| Labels used inside page templates, both languages | `src/content/ui.ts` |
| Page templates, shared by both languages | `src/views/` |
| Home and form text, English and Arabic | `src/content/dict.ts` |
| Refund rule (7 days). Also change the wording in both `pages.ts` files | `src/lib/refund.ts` |
| Customer messages | `src/lib/messages.ts` |
| Colours | `src/app/globals.css` |

## Languages and addresses

- Every public page exists in English (`/routes/`) and Arabic (`/ar/routes/`). When you add a route, city or service, add its Arabic text too: the build stops if it is missing.
- Every address ends with a slash. Make links with `href(locale, path)` from `src/lib/links.ts`, which adds the slash and the `/ar`.
- No redirects are set up. Next.js itself adds the slash when someone types an address without it (`trailingSlash` in `next.config.ts`).

`NEXT_PUBLIC_` values are fixed at build time: rebuild after changing them.

## How a booking moves

new → quoted → confirmed → assigned → completed, or cancelled at any point before completion.

- The customer accepts the price on a private link. If the price was changed meanwhile, the old one cannot be accepted.
- A partner can only be assigned if active, approved for the corridor, and holding a licence valid through the last travel day.
- Cross-border trips also need a written permit check.
- WhatsApp messages are prepared by the system and sent by a person. Email is automatic once SMTP is set.

## Go live

1. Create a libSQL database (for example Turso) and set `DATABASE_URL` and `DATABASE_AUTH_TOKEN`. Hosts such as Vercel do not keep local files.
2. Set everything else from `.env.example`, with new values for `ADMIN_PASSWORD` and `SESSION_SECRET`.
3. The host must set `x-real-ip` or `x-forwarded-for` itself, since request limits depend on it.
4. Deploy, then submit `/sitemap.xml` in Google Search Console.

## Photos

Files are in `src/images`, with their description, author and licence in `src/content/photos.ts`. To replace one with your own, overwrite the file and update its entry. Keep the credit for any photo that is not yours: `/photo-credits/` is built from that list and most of the licences require it.
