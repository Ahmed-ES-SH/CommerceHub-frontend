# Research: The Remaining Screens

Each decision is based on the code, the installed Next.js docs, or the backend plan. The owner
approved R1, R2 and R3 on 2026-12-13.

## R1. Form library (approved)

- **Decision**: use `react-hook-form` with `zod` for checkout, account settings and every dashboard form. Keep the built pattern (`useSignInForm`, `validateCredentials`) for the small auth forms.
- **Rationale**: `AGENTS.md` already names both for vendor forms, but neither is in `package.json`. The product form has up to 50 rows of options, and the page builder has eight different forms. `storeSectionSchemas.ts` also says its checks should move to Zod when Zod joins.
- **Command for the owner**: `npm install react-hook-form zod @hookform/resolvers`
- **Alternatives**: the hand-written pattern everywhere. It works, but product form, coupon form and builder would each grow their own copy of the same logic. `zod` is in `node_modules` today only because another package brought it, so it must not be imported yet.

## R2. How text reaches the browser (approved)

- **Problem**: `useTranslation()` imports `messages` from `translations.ts`, which holds **every namespace in both languages**. With 8 namespaces this is small. This feature adds about 30, so each shopper would download all admin and vendor texts, twice.
- **Decision**: keep `useTranslation("namespace.key")` as it is for callers, but read from a `TranslationsProvider`. Each area's layout (a Server Component) passes only its own namespaces in the current language.
- **Rationale**: no component changes, only the hook, one provider and the layouts.
- **Alternatives**: pass texts as props everywhere (a large rewrite), or leave it (the download grows with each page).

## R3. Sample data before real data (approved)

- **Decision**: every screen is built on sample data behind one helper per request. Connecting the API is a separate feature.
- **Rationale**: this is how the seven finished pages work. In the backend plan 116 of 228 tasks are done, and the build notes list answers the API doesn't send yet ([api-gaps.md](contracts/api-gaps.md)).
- **Alternative**: build and connect page by page. Each page would wait for its endpoints and for auth (L1).

## R4. Where shared code goes

- **Decision**: before any page, move what a second area needs from `website/` to `global/`:
  - types and sample catalog, imported by 54 and 7 files today
  - `routes.ts`, the cart, the toast, and the header and footer with what they import
- **Rationale**: `AGENTS.md` forbids importing across areas, and My orders uses the website header. Moving later would collide with every page in progress.

## R5. Sample session

- **Decision**: a small client store, built like `cartStore.ts`, remembers which demo role is signed in. `useSession()` returns `unknown`, `signedOut` or `signedIn`. `mockSignIn` sets it.
- **Rationale**: the header needs the "not known yet" state, which a client store has by nature. Public pages stay prerendered.
- **Limit**: this is **not access control**. Dashboards stay open until the L1 auth task adds real checks. Each dashboard layout marks the place with a `SWAP POINT` comment, as `mockSignIn.ts` does.

## R6. Opening every state for review

- **Decision**: in development, `?mock=<name>` asks a page's helper for another sample, for example `/en/vendor/orders?mock=empty`. One helper, `getMockScenario()`, reads it and always returns the normal state in production.
- **Rationale**: FR-006. The owner can open each state without editing code. It disappears together with the sample data.
- **Alternative**: a page that lists all states. It would be 38 more layouts to keep up to date.

## R7. Unknown addresses

- **Decision**: a catch-all route, `app/[locale]/(website)/[...rest]/page.tsx`, calls `notFound()`. `(website)/not-found.tsx` shows the page. `app/[locale]/not-found.tsx` shows the same page with its own header and footer, for the dashboards.
- **Rationale**: keeps language, header and footer. The other way, `global-not-found`, is experimental and skips the layout, so fonts and styles would have to be loaded again. `not-found.tsx` gets no params: read the language with `next/root-params`, as the storefront's already does.

## R8. Real 404s on pages with an id

- **Decision**: routes with a slug or number (`products/[productSlug]`, `orders/[orderNumber]`, ...) use `export const instant = false` and read the record before rendering, as the storefront does. Lists read filters inside `<Suspense>`, as Search does.
- **Rationale**: `cacheComponents` is on. If the record were read inside Suspense, an unknown order would answer 200 instead of 404.

## R9. General error page

- **Decision**: `error.tsx` is a Client Component that gets `error` and `retry`. "Try again" calls `retry()`.
- **Rationale**: the installed docs use `retry`, which loads the data again. Older examples use `reset`, which doesn't.

## R10. Dialogs, menus and dragging

- **Decision**: dialogs use the native `<dialog>`, as `LoginDemoDialog` does. Menus and selects wrap `radix-ui`, which is installed, in `app/components/ui/`. Dragging photos and sections uses the browser's own drag events, next to the required move buttons.
- **Rationale**: no new dependency. The buttons do the same work for keyboards and touch.

## R11. Frames

- **Decision**: a layout in a nested group, `vendor/(frame)/` and `admin/(frame)/`, holds the side navigation, top bar and banners. Create store sits outside it, because its design has no side navigation.
- **Rationale**: the group doesn't change the address. Both frames share one `DashboardFrame` in `components/global/`.

## R12. Colors

- **Finding**: the designs use no platform color without a token. The others are store colors that `stores.ts` already has, and a few shades in the bag and shutter drawings (`#a83a19`, `#d2613d`, `#b33e1b`, `#0b5a54`).
- **Decision**: drawings use `BagShape` and the `shutter-slats` utility, so no new token is planned. An agent that finds another color stops and reports it.

## R13. Contrast of store text

- **Decision**: fix `textOnColor()` before the pages that depend on it. One helper works out all four store colors from the chosen one.
- **Rationale**: Create store and Store theme preview any color a seller types. Today, only the sample stores' hand-made sets exist.
