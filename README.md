# CommerceHub frontend

CommerceHub is a marketplace of independent stores. Shoppers use one account to buy from many stores, and each store has its own cart, checkout and order. Sellers run a storefront with their own color, typeface and landing page. A platform admin reviews stores and records payouts.

This repository is the Next.js app. The API is a separate Laravel project. CommerceHub is a portfolio project: the stores and products are sample data, and payments are planned for Stripe test mode only.

**Live site:** <https://commerce-hub-frontend-smoky.vercel.app>. [SITE-PATHS.md](SITE-PATHS.md) links to every page in both languages.

## Status (2026-12-19)

| Part | State |
|---|---|
| Pages | All built, in English and Arabic: website, sign-in, shopper, vendor dashboard and admin dashboard |
| UI/UX audit | Fix waves 1 to 10 are done. Wave 11, the final check, was closed without being run |
| API | **Not connected.** Every page runs on sample data |
| Sign-in | **A mock.** The dashboards open without signing in, and nothing is access control yet |
| Emails | Four templates are designed but not built. They belong to the backend |
| Automated tests | None yet |

[screens/SCREENS-STATUS.md](screens/SCREENS-STATUS.md) tracks each page and what is still open. Many pages there still wait for the owner's final review.

**Next:** connect sign-in, the cart, checkout and payments to the API. [api-gaps.md](specs/001-remaining-screens/contracts/api-gaps.md) lists the data that the pages need and the API doesn't send yet.

## Run it

You need Node.js 20.9 or newer. The app needs no environment variables while it runs on sample data.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. You are redirected to `/en` or `/ar`, depending on your browser's language. The sign-in page lists a demo account for each role: customer, vendor and admin.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run lint` | Runs ESLint |
| `npm run check:lines` | Fails if a source file is longer than 300 lines |
| `npm run check:translations` | Fails if a text is missing or empty in English or Arabic |
| `npx tsc --noEmit` | Checks the types |

### See other page states

In development, many pages can show another state when you add `?mock=` to the address, for example `?mock=empty` or `?mock=save-failed`. Each page supports its own values. Production ignores the switch.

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
  components/     one folder per page, plus global/ and ui/ (shadcn/ui)
  hooks/  helpers/  lib/     each split into global/, website/ and dashboard/
  translations/   en/ and ar/, one JSON file per page or area
  globals.css     design tokens
proxy.ts          adds the language to addresses that don't have one
```

The sample data is in `app/lib/global/mockData/`, and the mock session is in `app/lib/global/mockSession.ts`.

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
