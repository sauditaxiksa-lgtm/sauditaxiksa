# SaudiTaxiKSA

Booking website and office dashboard. Next.js 16, TypeScript, Tailwind 4, SQLite database (Cloudflare D1 when live).

## Run it

    npm install
    npm run dev

Site: http://localhost:3000, Arabic: http://localhost:3000/ar/, office: http://localhost:3000/admin/. The office password is `ADMIN_PASSWORD` in `.env.local`.

## Where to change things

| What | File |
| --- | --- |
| WhatsApp, email, company name, CR, TGA licence, site address | `.env.production` for the live site, `.env.local` on your computer (all options in `.env.example`) |
| Open the site for bookings (`yes`, as now) or collect requests only, with a notice on every page (blank) | `NEXT_PUBLIC_SERVICE_OPEN` in `.env.production`, texts in `src/content/launch.ts` |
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
- WhatsApp messages are prepared by the system and sent by a person. Emails go out automatically from `NEXT_PUBLIC_CONTACT_EMAIL`, and the office can also write to the customer from the booking page. Replies are forwarded to the office inbox (Cloudflare dashboard, Email Routing). Alerts to the office use Cloudflare, emails to customers use Resend (free up to 3,000 a month and 100 a day).

## Live on Cloudflare

https://sauditaxiksa.com runs as the Cloudflare Worker `sauditaxiksa` (`wrangler.jsonc`, `open-next.config.ts`). Bookings are in the D1 database of the same name.

- To publish every push to `main` by itself: Cloudflare dashboard, Workers & Pages, sauditaxiksa, Settings, Builds, connect this repository. Build command `npm run cf:build`, deploy command `npm run cf:deploy`.
- Do not run `cf:build` in a folder that has `.env.local`: its passwords and local address would be copied into the published code. Use a fresh clone.
- After publishing changed pages, `npm run indexnow` tells Bing about them.
- The office password and session secret are the Worker secrets `ADMIN_PASSWORD` and `SESSION_SECRET`. `OPERATIONS_EMAIL`, the inbox for new booking alerts, and `RESEND_API_KEY` go in the same place.
- WhatsApp number, company name and the other `NEXT_PUBLIC_` details go in `.env.production`, which is public: never put a password there.

## Photos

Files are in `src/images`, with their description, author and licence in `src/content/photos.ts`. To replace one with your own, overwrite the file and update its entry. Keep the credit for any photo that is not yours: `/photo-credits/` is built from that list and most of the licences require it.
