# Implementation Plan: The Remaining Screens

**Branch**: `001-remaining-screens` (not created) | **Date**: 2026-12-13 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-remaining-screens/spec.md`

## Summary

Build the interface of the 38 unfinished screens in eight stories, on sample data, in English and Arabic.
A short foundation comes first: it moves shared code, adds the order types, badges, dialogs and sample
session, and prepares every text file and address. After it, several pages can be built at the same time
without two agents touching the same file.

Pages are delegated at the level in `SCREENS-STATUS.md`. L0 writes each brief and reviews each diff.

## Decisions by the owner

Answered on 2026-12-13. The reasons are in [research.md](research.md).

| | Question | Decision |
|---|---|---|
| **R1** | Form libraries for the larger forms | **Yes**: `react-hook-form`, `zod` and `@hookform/resolvers`. Installed on 2026-12-13 (T002) |
| **R2** | Texts in the browser | **Yes**: each area loads only its own texts, in one language (T006) |
| **R3** | Sample data first | **Yes**: all screens are finished on sample data before the API is connected. Gaps stay in [api-gaps.md](contracts/api-gaps.md) |

## Technical Context

**Language/Version**: TypeScript 5, React 19.3.1

**Primary Dependencies**: Next.js 16.5.1 (`cacheComponents` on), Tailwind CSS 4.3.3, `radix-ui`, `lucide-react`. `react-hook-form` 7.93, `zod` 4.6, `@hookform/resolvers` 7.0

**Storage**: none. Sample data in code, the cart and the sample session in `localStorage`

**Testing**: light checks and review only. No automated tests were asked for

**Target Platform**: current browsers, 360px to 1440px

**Project Type**: web application, frontend only. The backend is a separate repository

**Performance Goals**: public pages stay prerendered. No page sends texts of another area (R2)

**Constraints**: no builds, 300 lines per file, two languages, no new color tokens expected (R12)

**Scale/Scope**: 38 screens, about 30 new text files per language, 77 tasks

## Constitution Check

*Checked before research and again after the design. Result: passes.*

| Principle | Check | Result |
|---|---|---|
| I. The owner decides | The packages and the architecture change were approved above. No task builds | Pass |
| II. Designs are references | Every page task names its design and notes. Unknown colors stop the agent | Pass |
| III. Arabic and English | Both text files are part of each page task. The owner looks at both | Pass |
| IV. One place for everything | [routes.md](contracts/routes.md) fixes each folder. Shared code moves first (R4) | Pass |
| V. The server owns the truth | Totals, balances and example receipts come from helpers as ready amounts | Pass |
| VI. Everyone can use it | Move buttons beside dragging. Native dialogs and Radix menus (R10) | Pass |
| VII. Delegate the build | Each task has a level. Files that everyone needs are prepared by the foundation | Pass |

## Project Structure

### Documentation (this feature)

```text
specs/001-remaining-screens/
├── spec.md            what must be true, in eight stories
├── plan.md            this file
├── research.md        13 decisions with reasons
├── data-model.md      fields, limits and statuses
├── contracts/
│   ├── routes.md      address, folder and text file of every screen
│   ├── ui-data.md     how pages get and change data
│   └── api-gaps.md    what the API doesn't send yet
├── quickstart.md      how the owner checks a page
├── checklists/requirements.md
└── tasks.md           the work, in order
```

### Source Code (repository root)

New or moved folders only. The full list is in [routes.md](contracts/routes.md).

```text
app/
├── [locale]/
│   ├── not-found.tsx                 for pages outside the website
│   ├── (website)/
│   │   ├── [...rest]/  cart/  checkout/[storeSlug]/{,return/}  unsubscribe/
│   │   ├── s/[storeSlug]/products/[productSlug]/
│   │   └── not-found.tsx  error.tsx
│   ├── (auth)/register/  reset-password/
│   ├── (userDashboard)/orders/{,[orderNumber]/}  account/
│   ├── (vendorDashboard)/vendor/create-store/  (frame)/...
│   └── (adminDashboard)/admin/(frame)/...
├── components/
│   ├── global/                       header, footer, toast, cart, badges, dialogs, fields, DashboardFrame, errors/
│   ├── ui/                           Radix wrappers: menu, select
│   └── website/ auth/ userDashboard/ vendorDashboard/ adminDashboard/
├── helpers/dashboard/  hooks/dashboard/
├── lib/global/                       routes, catalogTypes, orderTypes, cartStore, mockSession, mockData/
├── lib/dashboard/                    types, mockData/
└── translations/{en,ar}/             one file per page or pair of pages
```

**Structure Decision**: the structure in `AGENTS.md`, unchanged. The only additions are two nested groups
named `(frame)`, which don't change any address (R11).

## Order of Work

```text
Setup (owner) → Foundation ─┬→ Story 1  Buy
                            ├→ Story 2  Account ──→ T023 account menu ─┬→ Story 4  Vendor → Story 5  Admin
                            └→ Story 3  Storefront                     └→ Story 6  Shopper's orders

Stories 3 and 4 → Story 7        Stories 4 and 5 → Story 8
```

- **Stories 1, 2 and 3** can run side by side after the foundation.
- **Stories 4 and 6 need the account menu** (T023), which is in every header and frame.
- **Story 5 needs the vendor frame** (T031), because both dashboards share it.
- **Story 7 needs story 3**, because the builder edits those sections and uses the same checks.
- At most three agents at once, so reviews keep up.

**First milestone:** foundation and story 1. A shopper can then go from a storefront to a payment result.

## How One Page Gets Done

1. **Brief (L0):** from the task, `routes.md`, the notes and a search through the design. Never the whole HTML file.
2. **Build (agent):** page, components, both text files, sample data and helpers. Then the light checks.
3. **Review (L0):** the diff line by line, with `clean-code-guard` and `test-guard`.
4. **Look (owner):** `/en` and `/ar`, with the states from [quickstart.md](quickstart.md).
5. **Land (L0):** the page and its row in `SCREENS-STATUS.md`, in one commit, when the owner asks for it.

A task is ticked after step 5, not after step 2.

## Risks

| Risk | What we do |
|---|---|
| Dashboards are open to anyone until real sign-in exists | Sample data only. Each layout has a `SWAP POINT` for the check, which is L1 work. Never connect real data first |
| Agents collide in shared files | T005 and T007 prepare all addresses and text files. Agents report a missing one and don't add it |
| The same order differs between shopper, seller and admin | One sample set (T008), used by all three |
| The product form and builder are too big for one task | They are split into three and four tasks, in order |
| Register has no build notes | L0 writes its states into the brief before delegating |
| API answers are missing | Listed in [api-gaps.md](contracts/api-gaps.md) and handed to the backend (T076) |

## Complexity Tracking

No violations.
