<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:command-rules (maintained by hand; keep outside generated blocks) -->

## Commands and tokens (owner's rules, 2026-12-13)

These rules come first. If another line in this file disagrees, follow these.

- **Never run a build** (`npm run build`, `next build`), and never tell a delegated agent to run one. Build testing waits until every screen in `screens/SCREENS-STATUS.md` is finished; then the owner decides.
- **Never install or uninstall packages.** Give the owner the exact command (`npm install ...` or `npm uninstall ...`), say why it is needed, and wait.
- **Never run a command that can print a lot of text.** Limit output (`head`, `grep -m`, `--stat`, `wc -l`) and read long files at most 100 lines at a time.
- **Claude Code checks work in only two ways:** the `clean-code-guard` and `test-guard` skills, and its own careful reading of the diff. It doesn't run other test or check commands. If one is needed, give the owner the command.
- **Run both guard skills every time, in every session** (owner's rule, 2026-12-13). After each finished task, and before ending any response that changed code, run `clean-code-guard` on the changed code and `test-guard` on the changed tests. Fix what they find, then close the response with one result line for each, for example `clean-code-guard: 2 fixed, 1 flagged` and `test-guard: no test changes`.
  - If the Skill tool doesn't list them, read `.claude/skills/<name>/SKILL.md` or `~/.agents/skills/<name>/SKILL.md` and follow it.
  - If they aren't installed at all, say so and give the owner the commands. They come from [amElnagdy/guard-skills](https://github.com/amElnagdy/guard-skills):
    `npx skills add amElnagdy/guard-skills --skill clean-code-guard --agent claude-code` and the same with `--skill test-guard`.
- **Ask before any big choice** (architecture, new dependency, changed scope, deleting work). Small choices with an obvious answer don't need a question.

<!-- END:command-rules -->

<!-- BEGIN:app-structure-rules (maintained by hand; keep outside generated blocks) -->

## App structure

All application code lives in `app/`. Routes, page components and shared code sit in three separate trees, and every file stays at or under 300 lines.

```
app/
  bff/                         route handlers the browser calls
  api/                         server-to-server route handlers, never called by the browser
  [locale]/                    routes only (Next.js file conventions)
    layout.tsx                 root layout: <html lang dir>, fonts, globals.css
    (website)/  (auth)/  (userDashboard)/  (vendorDashboard)/  (adminDashboard)/
  components/                  one folder per page, grouped by area
    website/home/  website/shared/  auth/…  userDashboard/…  vendorDashboard/…  adminDashboard/…
    global/                    shared by more than one area
    ui/                        shadcn/ui primitives (components.json points here)
  hooks/     global/  website/  dashboard/
  helpers/   global/  website/  dashboard/
  lib/       global/  website/  dashboard/
  translations/                en/ and ar/, one <namespace>.json per page or area
  styles/                      utilities.css, motion.css (imported by globals.css)
  globals.css                  design tokens (DESIGN.md)
proxy.ts                       redirects paths without a locale to /ar or /en
```

### Routes: `app/[locale]/`

- The root layout is `app/[locale]/layout.tsx`. Nothing routable sits directly in `app/`, except route handlers, without a locale: `app/bff/`, which the browser calls, and `app/api/`, which only other servers call (`api/revalidate`: Laravel's queue, with a shared secret); `proxy.ts` sends a path without a locale to the visitor's language (a saved `locale` cookie, then `Accept-Language`, then `en`). Supported locales come from `app/lib/global/locales.ts`.
- One route group per area: `(website)` for public pages (home, search, storefronts at `/s/{store-slug}`, product, cart, checkout), `(auth)`, `(userDashboard)`, `(vendorDashboard)` and `(adminDashboard)`. A group may add its own `layout.tsx`.
- Dashboard pages sit in a `(frame)` route group inside `vendor/` and `admin/`. Its `layout.tsx` draws the dashboard frame (`app/components/global/DashboardFrame.tsx`). `(frame)` appears in neither the address nor the components path. `vendor/create-store` is outside it, because it has no frame.
- Link addresses come from `app/lib/global/routes.ts`.
- Route folders hold only Next.js file conventions: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `route.ts` and similar. No components, hooks or helpers inside route folders.
- A `page.tsx` stays thin: it reads params, loads data and composes the components from its own components folder.

### Every page has its own components folder

Each page's components live in `app/components/<area>/<page>/`:

- `<area>` is the route group name without parentheses: `website`, `auth`, `userDashboard`, `vendorDashboard`, `adminDashboard`.
- `<page>` is the page's path inside its group with route syntax removed (`[storeSlug]` becomes `storeSlug`). A group's root page uses `home`.

| Route file | Components folder |
|---|---|
| `app/[locale]/(website)/page.tsx` | `app/components/website/home/` |
| `app/[locale]/(website)/s/[storeSlug]/page.tsx` | `app/components/website/s/storeSlug/` |
| `app/[locale]/(auth)/login/page.tsx` | `app/components/auth/login/` |
| `app/[locale]/(website)/s/[storeSlug]/products/[productSlug]/page.tsx` | `app/components/website/s/storeSlug/products/productSlug/` |
| `app/[locale]/(vendorDashboard)/vendor/(frame)/page.tsx` | `app/components/vendorDashboard/vendor/` |
| `app/[locale]/(adminDashboard)/admin/(frame)/orders/[orderNumber]/page.tsx` | `app/components/adminDashboard/admin/orders/orderNumber/` |
| `app/[locale]/(vendorDashboard)/vendor/(frame)/products/new/page.tsx` and `app/[locale]/(vendorDashboard)/vendor/(frame)/products/[productId]/page.tsx` | `app/components/vendorDashboard/vendor/products/productId/` (one shared form) |

These rows show the patterns. `specs/001-remaining-screens/contracts/routes.md` lists every screen of that spec, and `screens/SCREENS-STATUS.md` also has the pages built before it.

- A new page and its components folder are created together, even if the folder starts with one file.
- One component per file. The file name is PascalCase and matches the default export (`HomeAwning.tsx`).
- A page folder holds only components that page uses. When a second page needs one, move it: to `app/components/<area>/shared/` within one area, or to `app/components/global/` across areas. Never import from another page's folder.
- shadcn/ui primitives live in `app/components/ui/`. Wrap them for page styling; don't fork them per page.

### Hooks, helpers and lib

- `app/hooks/`, `app/helpers/` and `app/lib/` each split into `global/` (any area), `website/` (public pages) and `dashboard/` (the user, vendor and admin dashboards). Auth uses `global/`.
- Hooks are `useName.tsx` and start with `"use client"` when they use client APIs. Helpers are camelCase functions (`getTranslations.ts`). `lib/` holds configuration, constants and clients (`fonts.ts`, `storeFaces.ts`, `locales.ts`, `utils.ts`).
- Translations live in `app/translations/<locale>/<namespace>.json`. Each namespace has one line in the `Messages` type in `app/lib/global/translations.ts`, which loads the files. When one nears 300 lines, split it into two namespaces (`adminOrders`, `adminOrderDetails`).
- **Layouts provide the texts of client components, pages never do.** The root layout gives every area `common` and `status`; each area's layout lists that area's other namespaces. When a client component reads a new namespace with `useTranslation()`, add it to the list in its area's layout; a missing one fails only when the page opens, not in the type check. Never mount `<TranslationsProvider>` in a `page.tsx`. Only `not-found.tsx` in `app/[locale]/` and `vendor/create-store/page.tsx` pass their own texts, through `SiteChrome`, because no area layout is above them.
- Import through the `@/` alias (`@/app/components/website/home/HomeAwning`), not long relative paths.

### Arabic and English

The site ships in Arabic (right-to-left) and English. Neither is a second-class translation (DESIGN.md, Arabic and Right-to-Left).

- **No hard-coded interface text.** Every string comes from `app/translations/en/<namespace>.json` and `ar/<namespace>.json`, with the same keys in both. Server components use `getTranslations(locale, "namespace")`; client components use `useTranslation("namespace.key")`. `npm run check:translations` fails on a key missing from either file or an empty value.
- **Pages get the locale from params.** A `page.tsx` reads `locale`, checks it with `hasLocale()` and passes it down; components don't guess the language.
- **Logical properties only.** Use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`, `border-s`, `rounded-s-*`. Never `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left` or `text-right` in components. Use the `rtl:` variant only for what logical properties can't express (flipping a directional icon, mirroring a tilt).
- **Type:** headings use the `text-display` and `text-headline` utilities, which switch to the Arabic sizes and line-heights under `lang="ar"`. Never set `tracking-*` on text that may be Arabic.
- **Numbers and money:** format with `formatMoney()` (`app/helpers/global/formatMoney.ts`) or `Intl` with `numberingSystem: "latn"`, so both languages show Western digits.
- **Vendor and user text** (store names, product names, search terms) goes in `<bdi>` or carries `dir="auto"`, because it can be in either script.
- **Check both:** look at every changed screen in `/en` and `/ar` before it lands.

### File size: 300 lines at most

- Every file in `app/`, `scripts/`, `proxy.ts` and the config files is at most 300 lines, including CSS and JSON. ESLint's `max-lines` rule fails JS and TS files over the limit; `npm run check:lines` checks all of them.
- When a file nears the limit, split it by responsibility: sub-components into the same page folder, logic into a hook or helper, data and constants into `lib/`. Never squeeze code (long lines, removed blank lines) to pass the check.
- Not covered: `design-drafts/` (static HTML prototypes), Markdown docs, lockfiles and generated files.

### Design system

- Follow `DESIGN.md` ("The High Street"). The reference build is `design-drafts/home-draft-6-high-street.html`.
- Tokens live in `app/globals.css`, and utilities in `app/styles/utilities.css`:
  - Platform colors are Tailwind colors (`bg-pavement`, `text-night-ink`, `bg-marigold`, `bg-awning-cobalt`).
  - Store colors come from `--store-c`, `--store-on`, `--store-tx` and `--store-tint`, set on the store's element (`bg-store`, `text-store-on`, `text-store-tx`, `bg-store-tint`).
  - Signature patterns are utilities: `awning`, `shutter-slats`, `glass-reflection`, `kerb`, `tnum`, `focus-on-dark`.
- Fonts load once in the root layout through `app/lib/global/fonts.ts`. Use `font-sans` (Familjen Grotesk) for text and `font-heading` (Anybody) for headings. Set store names with `storeNameStyle()` from `app/lib/global/storeFaces.ts`.
- No hard-coded hex values or one-off fonts in components. Add a token to `globals.css` and `DESIGN.md` first.

<!-- END:app-structure-rules -->

<!-- BEGIN:agent-delegation-levels (maintained by hand; keep outside generated blocks) -->

## Agent delegation levels

**Default implementer (owner's rule, 2026-12-23): a Claude subagent running Sonnet 5.6, for every implementation task at every level: at `xhigh` effort for complex tasks and `high` for smaller ones.** Opus 5.6 at `high` is only a last option, for very complex tasks. At most 3 subagents run at a time. Claude Code starts one with the Agent tool (`subagent_type: "general-purpose"`, `model: "sonnet"` or `"opus"`, `effort`), without asking first. This is the owner's standing request to use subagents. If you are that subagent, do the work yourself and don't start another one.

The main session still plans, writes the brief, reviews the diff and lands it; it writes no code. "L0 only", "Brief, review and escalation" and the checks below apply to the subagent too. If it fails review twice on the same task, stop and ask the owner.

The levels, models and task map below apply **only when the owner asks for an external coding agent** (the `*-delegate` skills). The orchestrator (Claude Code) then picks the level. A delegated agent never has the final say.

### Levels

Ratings come from public benchmarks as of December 2026. Most figures are vendor-reported, so they are a starting point, not a guarantee. Re-rank from our own review results over time.

| Level | Agent (skill) | Model | Evidence | Strengths | Use for |
|---|---|---|---|---|---|
| **L0** | Claude Code (orchestrator) | Claude Opus 5.5 | Leads the Artificial Analysis Coding Agent Index (62) and FrontierCode 2.0 (45.5%) | Planning, review, highest-risk code | Never delegated, see "L0 only" |
| **L1** | `agy-delegate` | Gemini 4 Carbon | Coding Agent Index 60 in Antigravity CLI; FrontierCode 2.0 40% | Large multi-file features, hard reasoning | Complex features with money, auth, concurrency or tenant isolation in scope |
| **L2** | `codex-delegate` | GPT-6 Luna (`gpt-6-luna`) | Coding Agent Index 41 (independent); DeepSWE v1.1 66.6% (OpenAI) | Reliable, well-scoped feature work | Standard features across a few files with clear acceptance criteria |
| **L3** | `opencode-delegate` | DeepSeek V4.1 Flash (`opencode/deepseek-v4.1-flash-free`) | DeepSWE v1.1 74.2% self-reported, but harness-sensitive (65.6–69.8 elsewhere); hands-on tests below its benchmarks | Cheap, good on narrow well-specified tasks | One module, fully specified, existing tests to lean on |
| **L4** | `mcode-delegate` | MiniMax M3.1 Flash | AA Intelligence Index 43; Arena coding rank 40 of 65; DeepSWE 73.7% self-reported | Very cheap and fast | Mechanical, low-risk changes |

### Model selection per CLI

- **agy:** pass `--model` with the Gemini 4 Carbon id from `agy models`. On 2026-12-09 that list showed only Gemini 4 Hydrogen. If Carbon is not listed, do not silently run another model as L1: send L1 work to L2 with `model_reasoning_effort=high`, or keep it at L0.
- **codex:** `-m gpt-6-luna`. The global default effort is `low`. Pass `-c model_reasoning_effort="medium"` for L2 work, `"high"` when standing in for L1.
- **opencode:** always pass `-m opencode/deepseek-v4.1-flash-free`. The global default is `freellmapi/auto`, which is not the model this level was rated on.
- **mcode:** uses the MiniMax account login (`minimax_oauth`). Pass `-m` with the M3.1 Flash id if it is not already the default.

### How to pick a level

Rate the task on three questions. The **highest** answer decides the level.

1. **Risk.** Does it touch money, auth/session, tenant isolation, inventory, the order state machine, webhooks or secrets? Yes → at least L1, and the L0 review is line by line.
2. **Scope.** One file or a mechanical sweep → L4. One module → L3. A few files across layers → L2. Many files or a new subsystem → L1.
3. **Spec clarity.** Exact acceptance criteria and existing tests → one level lower is fine. Vague or needs design choices → L0 settles the design first (spec-kit `/speckit-plan`), then delegate.

### L0 only (never delegate)

- Spec-kit artifacts: constitution, `spec.md`, `plan.md`, `tasks.md`, clarify and analyze steps.
- Final review and landing of every delegated diff; commits, pushes, PRs.
- Anything with real secrets, `.env` files, deployment credentials or Stripe keys.
- Decisions that change the PRD, spec or schema v5 (open questions OQ-*).

### Brief, review and escalation

- **Brief:** name the user story / FR IDs (for example US-CHK-01, FR-IN-1), the files in scope, the acceptance criteria copied from the spec, and the light checks the agent must pass (never a build). Tell the agent which files it must not touch.
- **Review:** read the diff yourself and use the `clean-code-guard` and `test-guard` skills; never trust the agent's own report. Reject changes outside the brief.
- **Escalate:** if a level fails review twice on the same task, move it up one level. If L1 fails, L0 does it.
- **Demote:** if a level passes review cleanly on several tasks of a kind, that kind may move down one level. Record the change in this table.
- **Parallel work:** two delegated agents never edit the same files at the same time.

### Frontend task map (CommerceHub, Next.js)

| Level | Typical frontend tasks |
|---|---|
| L1 | BFF route handlers and httpOnly-cookie auth (FR-ID-1, NFR-SEC-2), guest cart merge on login (FR-CT-1), checkout and payment-return polling (US-CHK-*), ISR tags and `/api/revalidate` (FR-WEB-2) |
| L2 | Page builder editor with per-section Zod schemas (FR-SP-2), vendor dashboard forms (react-hook-form + Zod), TanStack Query data layers, route groups and role guards (FR-WEB-1), Playwright journeys |
| L3 | A single landing-page section component, admin tables, order history pages, one Playwright spec from written AC |
| L4 | Static presentational components, Tailwind styling fixes, copy changes, icons, regenerating TS types from OpenAPI, lint fixes |

**Every frontend brief includes:**
- This Next.js version has breaking changes, so read the relevant guide in `node_modules/next/dist/docs/` before writing code (see the block above).
- The App structure rules above: each page's components go in its own `app/components/<area>/<page>/` folder, no file passes 300 lines, every string is in both translation files, and layouts use logical properties so Arabic mirrors.
- `DESIGN.md`.

**Checks before landing:** the delegated agent runs `npm run lint`, `npm run check:lines`, `npm run check:translations` and `npx tsc --noEmit`, and reports only pass or the first errors. Claude Code doesn't rerun them (see "Commands and tokens"). No build. Reject a diff that puts components in a route folder, imports from another page's components folder, splits a file only by squeezing it, hard-codes interface text, or uses physical `left`/`right` spacing.

### Building pages from screen designs (decided 2026-12-11)

The user supplies finished page designs as static HTML in `screens/html_screens/<screen>/code.html` (see "Screen designs" below for the folder map and the build status). They are Tailwind via the CDN, written by a design tool. **These pages go to the default implementer** (the subagent above). The main session does not build them itself: it writes the brief, follows the agent and reviews the result.

**Level, only if the owner asks for an external agent.** One page built from its design is L3 (`opencode-delegate`). Purely static screens with no form or state may go to L4. A page with several forms or complex client state goes to L2. Whoever builds the page builds the **UI only**: markup, components, translations and client-side form validation. Wiring a form to auth, session, cart or payment APIs is a separate task at the level the task map gives it (auth/session is L1).

**Before writing the brief (L0, cheap):** grep the design instead of reading it in full. Look for hex colours, CDN `<script>` and font `<link>` tags, the icon set and every visible string. Check which components in `app/components/<area>/shared/` the page can reuse. Pick a finished page in the same area as the pattern to copy (for auth, `app/components/auth/login/`). Screen folder names differ from route names (`sign_in` is the `login` route); `screens/SCREENS-STATUS.md` maps them. Put the states, mobile layout and Arabic text from the screen's `build-notes` file in the brief, because the HTML shows only the English desktop page.

**Conversion rules every design brief states:**
- The HTML is a visual reference, never code to paste. Nothing from `screens/` is imported or copied into `app/` as-is.
- Map every hex colour to an existing token in `app/globals.css`. If no token fits, stop and report the colour. Only L0 adds tokens (to `globals.css` and `DESIGN.md` together).
- Drop the Tailwind CDN script, the Google Fonts links and inline `tailwind.config`. Fonts come from the root layout (`font-sans`, `font-heading`).
- Replace Material Symbols icons with `lucide-react`. Flip directional icons with `rtl:`.
- Never link the design's `lh3.googleusercontent.com` photos. Use the images the mock data already has.
- Move every visible string into the page's namespace: `app/translations/en/<namespace>.json` and `ar/<namespace>.json`. Write natural Arabic, not word-for-word translation.
- Split the page into components in `app/components/<area>/<page>/`, one per file. Reuse `<area>/shared/` components rather than duplicating them. Keep `page.tsx` thin.
- Use logical properties only, and keep every file at 300 lines or fewer, as in the rules above.

**Review (L0):** read the diff line by line, compare it with the design and build notes, and use the `clean-code-guard` and `test-guard` skills. Then ask the owner to look at the page in `/en` and `/ar`. Reject and re-brief on any rule break. Escalate after two failed reviews, as above. When a page lands, move its row in `screens/SCREENS-STATUS.md` from the waitlist to Finished in the same commit.

<!-- END:agent-delegation-levels -->

<!-- BEGIN:screen-designs (maintained by hand; keep outside generated blocks) -->

## Screen designs

**Start here for any page work:** `screens/SCREENS-STATUS.md` lists every finished page and the waitlist, with each page's design folder, build notes, route and delegation level. Don't rescan `screens/` to find out what is built.

| Path | What it is | When to read it |
|---|---|---|
| `screens/SCREENS-STATUS.md` | Finished pages, waitlist, build order, open fixes | Every session that builds a page |
| `screens/docs/DECISIONS.md` | Answers to the open product questions (2026-12-12) | Before a page with money, orders, accounts or store rules |
| `screens/docs/build-notes/NN-*.md` | States, dialogs, error texts, mobile layout and Arabic text for each page | Always, for the page being built |
| `screens/docs/SCREENS-BRIEF.md` | Purpose and contents of each screen (IDs W1, C1, V1, D1...) | Only the screen's own section (`grep -n '^###'`) |
| `screens/docs/stitch/NN-*.md` | Prompts for the design tool | Only to settle what a design should show. Their "save to" paths are out of date |
| `screens/html_screens/<screen>/code.html` | The design: English, 1440px, one state | `grep` it or read at most 100 lines at a time |

When they disagree: `DECISIONS.md`, then the build notes, then the HTML. Prompts inside the build notes ("Create a new screen...") describe a state to build, not a task to run.

### Rules that apply to many screens

- **One store at a time:** each store has its own cart group, checkout and order. No guest checkout and no checkout across stores.
- **Money:** prices before checkout say "excl. tax". Tax is 14%. Shipping is $15 per order, free when the subtotal after discount is $300 or more. The platform keeps 5% of the subtotal after discount, and a sale stays pending for 7 days. The server computes totals; the UI only shows them.
- **An order has three separate statuses,** never merged: Order (Waiting for payment, Confirmed, Expired, Cancelled), Payment (Unpaid, Paid, Failed, Refund in progress, Refunded, Refund failed), Delivery (Not started, Processing, Shipped, Delivered). One badge style for all, specified in build notes 04.
- **Store status:** pending, rejected and suspended stores show a banner on every vendor page. A suspended store is read-only except for delivery updates.
- **Demo mode:** the demo admin sees normal buttons, a fixed banner, and a "not allowed" toast after any action. The API hides real people's names and emails from demo accounts.
- **Missing or forbidden pages** look the same: Page not found. Never reveal that a page exists. A suspended store shows Store unavailable.
- **Never color alone:** every status and error has an icon or text. Touch targets are at least 44px.
- **Out of scope:** reviews, wishlists, messages, returns, partial refunds, staff accounts, bank details, other currencies, dark theme.

<!-- END:screen-designs -->
