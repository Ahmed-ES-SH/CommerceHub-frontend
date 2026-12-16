# Users — `/{locale}/admin/users`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/admin/users (and `/ar/admin/users`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (directory table) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: the search was not used and page 2 was not opened. Sample names and emails are not repeated here.

**Shell:** top bar, side navigation and page header as in `overview.md` (S1–S7 apply; S5 seen here too); "Users" is the current nav item.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | "86 people, and all of them can shop", "12 own a store", "2 are admins", "Showing 1 to 10 of 86" ✓ |
| H2 Match system / real world | 3 | Plain role wording; "No store" instead of blanks |
| H3 User control and freedom | 2 | No way to act on a user (suspend, change role, open a record); rows don't open anything (F3) |
| H4 Consistency and standards | 2 | Search here has a separate "Search" button; Stores search filters as you type; the search icon mirrors differently on the two pages (F6, RTL) |
| H6 Recognition rather than recall | 2 | Avatars show "S4" for three different users; the owners block repeats the Stores table with initials only (F2, F4) |
| H7 Flexibility and efficiency | 1 | No role filter (the "12 own a store" and "2 are admins" counts aren't links), no sorting, "Next"-only paging through 86 users (F1) |
| H8 Aesthetic and minimalist design | 2 | ~300px "Who owns which store" block above the table; a mostly empty "Store" column (F2, F5) |
| H10 Help and documentation | 3 | Lede and counts explain who is in the list |
| H5, H9 | n/a | No actions or errors on this page |
| **Total** | **18/32 (56%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Table with caption and headers, labelled search, pagination nav ✓; role pills icon + text ✓; avatar initials not hidden from AT ("S4 Shopper 45") (F4) |
| Performance | 3 | Light page |
| Theming | 3 | Platform layer only; Night Ink KPI panel + Awning Mist owner panel + white table card drift (F7) |
| Responsive | 3 | Rows become stacked items at 500px; the owner block moves below the list ✓ (a good call); ~2,700px |
| Implementation integrity | 2 | Search component differs from the Stores one (button vs live, icon side in Arabic) (F6) |
| **Total** | **14/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the KPI panel holds three numbers in ~290px; the "Store" column says "No store" on every shopper row (most of the table); the Joined column sits at the far end with an empty band before it |
| R2 – photos on product and store cards | **Fail** for the store cards – the 12 "Who owns which store" cards are monogram tiles only, with the same initials repeated (LL ×2, CK ×2, BB ×2, PP ×2). User avatars as initials are fine (people, not products/stores), but uninformative here |

## Verdict
A read-only phone book. It answers "how many users and who owns which store" but not the questions an operator actually brings to a users page: find this person, see what they bought or sell, change their role, or block them. The owners grid is a nice idea but duplicates the Stores page and adds no photos.

## What works
- Clear headline numbers in plain words.
- Role pills with icon + text ✓; "No store" instead of an empty cell.
- On phones the owners block drops below the list, so the list comes first.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | H7 | Filters / paging | With 86 users there's no role filter, no sorting and only "Next". Finding the 2 admins means paging 9 times. The KPI counts look like they could filter but don't. | Turn the counts into filter pills: `All 86`, `Store owners 12`, `Admins 2`, `Shoppers 72` (links with `aria-current`); sortable Name / Joined headers (`aria-sort`); numbered pagination at 25 per page. |
| F2 | P2 | R1, R2, H8 | "Who owns which store" | 12 cards (~300px) repeat the Stores table's Store + Owner columns, with initials that collide. | Remove it; show the owned store in the table's Store column as a link with the store's logo/cover thumbnail (`size-6 rounded-[4px] object-cover`). If kept, use store photos and make it a collapsed `<details>`. |
| F3 | P1 | H3, H7 | Rows | Rows lead nowhere and there are no actions: no user record, no orders, no role change, no suspend. | Make the name a link to `/admin/users/{id}` (orders count, last sign-in, store, role history); add a row menu with "Change role" and "Suspend account" (Error Brick, confirm with reason). |
| F4 | P2 | H6, WCAG 1.1.1 | Avatars | Initials take the first letter and the first digit: "Shopper 45", "Shopper 44" and "Shopper 43" all show "S4". They add a lookalike tile and are read aloud before the name. | Use the profile photo when there is one; otherwise a generic person icon in Pavement Deep, `aria-hidden`. Never derive initials from digits. |
| F5 | P2 | R1, H8 | Columns | "Store" is "No store" for nearly every row; Email is long and Joined sits at the far end. | Merge Store into the Roles cell ("Owner of Copper Kettle"), add useful columns: `Orders`, `Last active`; set `table-fixed` widths so Joined isn't pushed to the edge. |
| F6 | P2 | H4, logical properties | Search | Users search needs a "Search" button press; Stores search has none. In Arabic the icon sits at the physical left (inline end) here, but at the inline start on Stores. | One `AdminSearch` component: icon `start-3`, input `ps-10`, filters on input with a 250ms debounce, Enter also submits; used on Stores, Users and Orders. |
| F7 | P3 | DESIGN.md (no identical bordered cards), Two Layers | Containers | Night Ink KPI panel, Awning Mist owner panel with white cards, white table card with grey header band. | KPI pills in the filter row (F1); shared `DataTable` frame (see `orders.md` F6). |

## Arabic / RTL
- Mirrors correctly: KPI panel and owner grid swap, table reads right to left, role pills ✓, Lalezar title, Readex Pro text, «86 مستخدمًا» with correct plural ✓.
- **Search icon not mirrored** (at the left, inline end), unlike Stores (F6).
- **Numeric dates** («2026/12/12»); use the medium date style (see `alerts.md`).
- Emails are LTR inside RTL cells and align correctly (they're isolated) ✓.
- No overflow at 1440px.

## Mobile (500px)
- Search + "Search" button on one row, then stacked user items (avatar, name, email, role pill, store, date) ~85px each ✓; owners grid after the list ✓.
- Shell: see `overview.md` S3/S4.
