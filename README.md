# CommerceHub frontend

CommerceHub is a marketplace of independent stores. Shoppers use one account to buy from many stores, and each store has its own cart, checkout and order. Sellers run a storefront with their own color, typeface and landing page. A platform admin reviews stores and records payouts.

This repository is the Next.js app. The API is a separate Laravel project. CommerceHub is a portfolio project: the stores and products are sample data, and payments run in Stripe test mode only.

**Live site:** <https://commerce-hub-frontend-smoky.vercel.app>. [SITE-PATHS.md](SITE-PATHS.md) links to every page in both languages.

## Status (2027-01-01)

| Part | State |
|---|---|
| Pages | All built, in English and Arabic: website, sign-in, shopper, vendor dashboard and admin dashboard |
| UI/UX audit | Fix waves 1 to 10 are done. Wave 11, the final check, was closed without being run |
| API | **Connected.** Every screen uses the API. Plan 16 (on `feat/final-check`, 2027-01-01, not merged) also removes the `?mock=` review states and the sample catalogue, and lets Laravel search, sort, filter and count over all results. Only the demo stores' looks (photo, category, product icons) still come from this app |
| Sign-in | Connected: sign in, register, sign out, password reset, the email code, name, email, password and language changes, and server checks on the pages that need an account |
| Emails | The backend sends the password reset link, the email code and the order and store emails |
| Demo logins | Their limits and the nightly reset are built and merged |
| Automated tests | None yet |

[screens/SCREENS-STATUS.md](screens/SCREENS-STATUS.md) tracks each page and what is still open. Many pages there still wait for the owner's final review.

**Next:** merging plan 16 and deploying, backend first. Saved addresses are not in this release. [api-gaps.md](specs/001-remaining-screens/contracts/api-gaps.md) lists the data that the pages need and the API doesn't send yet.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The public pages need the API for real data, and so does signing in. Start the API too:

1. Open the folder that holds the `Makefile`, `compose.yaml` and `backend/`. Create the backend's settings, unless it has them already:

   ```bash
   [ -f backend/.env ] || cp backend/.env.example backend/.env
   ```

2. Put the same `BFF_SHARED_SECRET` in `backend/.env` and in this app's `.env.local`.
3. Check who runs the containers (see below), then start the backend on <http://localhost:8000> and add the demo accounts:

   ```bash
   make up
   make artisan ARGS="key:generate"   # only for a new backend/.env
   make migrate
   make artisan ARGS="db:seed --class=CategorySeeder"
   make artisan ARGS="db:seed --class=DemoAccountsSeeder"
   make restart
   ```

4. Restart `npm run dev` after you change `.env.local`.

`make up` builds the API image for the user who runs it, and the containers run as that user: uid 1000 for the first user on most Linux systems. They write to `backend/storage` and `backend/bootstrap/cache`, and `key:generate` writes to `backend/.env`. If the checkout belongs to another user, hand these over before `make up`:

```bash
sudo chown -R "$(id -u):$(id -g)" backend/storage backend/bootstrap/cache backend/.env
```

As root, `make up` fails, because the image can't be built for root. Use these commands in its place; the containers then run as uid 1000:

```bash
chown -R 1000:1000 backend/storage backend/bootstrap/cache backend/.env
docker compose build
make install
make start
```

The reset link and the email code arrive by email. Locally the backend's `queue` service has to run, and the emails open in Mailpit at <http://localhost:8025>. The backend's `FRONTEND_URL` has to be the same address as `APP_ORIGIN`, because the reset link is built from it.

Open <http://localhost:3000>. You are redirected to `/en` or `/ar`, depending on your browser's language. While `DEMO_ENABLED` is on, the sign-in page lists a demo account for each role: customer, vendor and admin. Left empty, it is on in development and off elsewhere.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run lint` | Runs ESLint |
| `npm run check:lines` | Fails if a source file is longer than 300 lines |
| `npm run check:translations` | Fails if a text is missing or empty in English or Arabic |
| `npx tsc --noEmit` | Checks the types |

### When the API is down

Since plan 16 (on `feat/final-check`):

- A page that was already built stays up.
- A store or product page that was never built shows "This page didn't load" with "Try again". `/stores` and `/search` keep their frame and say that they didn't load.
- A build without the API succeeds. Its home page says that it didn't load until a later visit refreshes it.

After a change that refreshes the public pages, the first visitor to each of them still sees the old version once, while the new one is made.

## Sign-in and the API

The browser never talks to the API. It calls this app's own `/bff/...` addresses, and this server calls Laravel and keeps the token in an `httpOnly` cookie, `ch_session`. So the two projects can live on different domains, and the API needs no CORS rule for this site.

| Variable | In production |
|---|---|
| `API_INTERNAL_URL` | The API's origin, such as `https://api.example.com`. It must be `https`, without `/api` |
| `APP_ORIGIN` | This site's public origin, such as `https://shop.example.com`. Signing in works on this address only, so not on Vercel's preview addresses. The API's `FRONTEND_URL` has the same value |
| `BFF_SHARED_SECRET` | A long random value, the same in the API. Never in a `NEXT_PUBLIC_` variable |
| `REVALIDATE_SECRET` | A long random value, the same in the API: its queue proves with it that a request to `/api/revalidate` is its own. Without it, that route refuses every request |
| `DEMO_ENABLED` | `true` offers the demo logins; left empty, it is on in development and off elsewhere. The same in the API. Set it for the build and for the running server |

On Vercel, also keep "Enable access to System Environment Variables" on. The app passes the visitor's IP address to the API only where Vercel guarantees it. Without it, the API's rate limits see every visitor as one address.

## Stack

- Next.js 16 (App Router, with `cacheComponents` on), React 19 and TypeScript
- Tailwind CSS 4, shadcn/ui and lucide-react icons
- react-hook-form and Zod for forms

This Next.js version has breaking changes. Read the guides in `node_modules/next/dist/docs/` before you write code.

## Structure

```
app/
  [locale]/       routes only, one group per area:
                  (website) (auth) (userDashboard) (vendorDashboard) (adminDashboard)
  bff/            route handlers for the account: sign-in, passwords, email code, "who am I"
  components/     one folder per page, plus global/ and ui/ (shadcn/ui)
  hooks/  helpers/  lib/     each split into global/, website/ and dashboard/
  translations/   en/ and ar/, one JSON file per page or area
  globals.css     design tokens
proxy.ts          adds the language to addresses that don't have one
```

The demo stores' looks are in `app/lib/global/sampleStoreLooks.ts`, and the demo products' icons in `app/lib/global/sampleProductIcons.ts`. The server checks who is signed in with `app/helpers/global/currentUser.ts`.

## Rules to know

**Code** (the full list is in [AGENTS.md](AGENTS.md))

- Source files have 300 lines at most.
- Route folders hold only Next.js files. Components go in `app/components/<area>/<page>/`.
- Every interface text is in both translation files. Layouts pass the texts to client components; pages don't.
- Use logical spacing (`ms-*`, `pe-*`, `text-start`), so that Arabic mirrors correctly.
- Use design tokens, never hard-coded colors or fonts.

**Product** (more in [AGENTS.md](AGENTS.md), "Rules that apply to many screens"; answers to open product questions are in [DECISIONS.md](screens/docs/DECISIONS.md))

- A checkout covers one store. There is no guest checkout.
- Prices are in US dollars. Before checkout they are marked "excl. tax"; tax is 14%.
- Shipping is $15 per order, and free from $300 after discounts.
- The platform keeps 5% of each sale after discounts. The store's share is held for 7 days before it can be paid out.
- The server calculates all totals. The interface only shows them.
- Order, payment and delivery are three separate statuses.

## Documents

| Document | Read it for |
|---|---|
| [PRODUCT.md](PRODUCT.md) | Users, purpose and limits, in short |
| [CommerceHub-PRD.md](CommerceHub-PRD.md) | Full requirements and user stories |
| [CommerceHub-Project-Spec-v3.md](CommerceHub-Project-Spec-v3.md) | Technical decisions. Where it differs from the PRD on language or screens, follow the PRD |
| [DESIGN.md](DESIGN.md) | The design system, "The High Street" |
| [AGENTS.md](AGENTS.md) | Code rules and the workflow for coding agents |
| [specs/001-remaining-screens/](specs/001-remaining-screens/) | Spec, plan and tasks for the screens |
| [plans/ui-ux-audit-waves.md](plans/ui-ux-audit-waves.md) | The audit fixes, wave by wave |
