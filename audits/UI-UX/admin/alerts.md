# Alerts — `/{locale}/admin/alerts`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/admin/alerts (and `/ar/admin/alerts`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (work queue) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: no alert was opened, resolved or filtered. "Mark as resolved" and "Resolve" were not pressed, so what they do (confirm, ask for a note, or act at once) could not be checked.

**Shell:** top bar, side navigation and page header as in `overview.md` (S1–S7 apply here too); "Alerts" is the current nav item with its count badge.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Open/Resolved counts, age of the urgent alert, who resolved what and when ✓ |
| H2 Match system / real world | 3 | Alerts are written as plain consequences ("Adam Reed is still owed this money", "$58.32 arrived 4 minutes after the order expired. It was sent back.") |
| H3 User control and freedom | 2 | Resolve sits on every row with no visible undo or reopen; behaviour not verifiable without pressing (F4) |
| H4 Consistency and standards | 2 | "Mark as resolved" and "Resolve" for the same act; "Resolved lately" set larger than the page title; trailing arrows on buttons (F3, F5) |
| H5 Error prevention | 2 | A one-click Resolve next to "Open order" on every row; the resolved list shows a note was recorded, but nothing on the row says one will be asked for (F4) |
| H6 Recognition rather than recall | 3 | Type icon + title + store + order number + time on each row |
| H7 Flexibility and efficiency | 2 | Type counts aren't filters; no filter by store or type; no bulk resolve; the order number in each row isn't a link (F6) |
| H8 Aesthetic and minimalist design | 2 | Rows ~110px with actions on their own line and the right half of each row empty; the urgent alert is shown twice (F1, F2) |
| H9 Error recovery | n/a | No error states seen |
| H10 Help and documentation | 3 | Lede "Payments that need a person to look at them"; resolution notes teach what others did |
| **Total** | **22/36 (61%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Regions, h1→h2→h3, alerts as a labelled list, status tabs as a labelled nav with counts in the link names ✓; severity is shown only by the "Most urgent" block, not on rows (F7); resolve buttons don't name the alert ("Resolve" ×5) (F8) |
| Performance | 3 | Light page; loads with a status line |
| Theming | 2 | Middle-dot meta strings and trailing arrows (DESIGN.md Don'ts), Awning Mist panel, display type for an h2, resolved items as identical bordered cards (F3, F5, F9) |
| Responsive | 3 | Stacks to one column at 500px with no overflow; ~2,500px tall |
| Implementation integrity | 3 | Coherent; label and type-scale drift |
| **Total** | **14/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – each open alert takes ~110px with its two buttons on a separate line, leaving ~550px of empty white to the inline end of every row; "Resolved lately" adds a ~90px display heading and four separate cards. Page ~2,100px for 9 items |
| R2 – photos on product and store cards | **Pass (n/a for photos)** – there are no product or store cards here; icons mark alert types only, which is R2's "simple items" ✓. Store names are plain text; a small store monogram would help scanning but is not required |

## Verdict
A clear, honest work queue: the most urgent item is pulled out with the amount and the person affected, every alert is written in plain consequences, and the resolved history shows who did what. It reads as a decent generic admin page with CommerceHub type and colour. It loses points on density (tall rows, a duplicated urgent item) and on action safety: the operator can't see what "Resolve" will do before pressing it.

## What works
- "Most urgent": money owed, to whom, why, which store, since when, with one marigold "Open order" (Market Light ✓) and a line "Mark as resolved".
- Plain-language alert copy, specific amounts and minutes. Great H2/H9-style writing for an operator.
- "Resolved lately" records who resolved each alert, when, and their note: a good audit trail on the page.
- Type icons are simple line icons paired with text: exactly R2's "icons for simple items".

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | R1, H8 | Open alerts list | Each row stacks title, sentence, meta line, then two buttons on their own line (~110px). The row's inline end is empty for ~550px. Five alerts take ~550px. | One-line rows: `grid grid-cols-[24px_1fr_auto] items-center gap-4 py-3 border-b border-kerb-line`; title + sentence in the middle (`line-clamp-1` sentence), meta under it in `text-sm text-dusk-ink`, and the two actions at the end (`flex gap-2`, line-small pills). ~64px per row; 10 rows fit on the first screen. |
| F2 | P2 | H8, H4 | "Most urgent" + list | The urgent alert (Refund failed, CH-000119) is shown in the hero block and again as the second row of the list. The block's "Most urgent" title is display size (~60px). | Keep the hero, but mark the same row in the list as "Most urgent" (`bg-error-brick/5` row tint and a small text tag) and drop the duplicate, or exclude it from the list. Title step `text-2xl font-display`. |
| F3 | P2 | H4 | Resolve buttons | The same act is "Mark as resolved" in the hero and "Resolve" on rows (Arabic: «حدّده كمحلول» vs «حُلّ التنبيه»). | One label in both places: "Mark as resolved" / «حدّده كمحلولًا». One translation key. |
| F4 | P1 | H5, H3, Error Brick | Resolve actions | Resolve closes a money problem (a customer still owed $87.96), yet it is a plain line button beside "Open order", with nothing showing it will ask for a note or can be undone. The resolved list shows notes were recorded, so a dialog may exist, but the row doesn't say so. | Open a small dialog: "Mark 'Refund failed' on CH-000119 as resolved?" with a required note field ("What did you do?") and "Mark as resolved" / "Cancel". After it, show a toast with "Undo" (`role="status"`) and a "Reopen" action on resolved items. Keep it a line button (not Error Brick: it isn't destructive), but put it after "Open order" with `ms-auto` space so it isn't hit by mistake. |
| F5 | P2 | H4, Sentence Case/Type scale | "Resolved lately" heading | The h2 is set as large as (or larger than) the page's h1 "Alerts" (~64px display). It breaks the hierarchy and adds ~90px. It also duplicates the "Resolved 4" tab. | `text-xl font-semibold` section heading with a "See all resolved" link (to the existing `?state=resolved` tab) at the inline end; show the last 3. |
| F6 | P2 | H7 | Type counts and meta | The "Open alerts" side panel lists counts by type (Refund failed 1, Late payment refunded 2…) but they are not links; the order number in each meta line is plain text; there is no filter by store. | Make each type row a link: `href="?type=refund_failed"` with `aria-current` when active; turn the order number into a link and the store name into a link to `/admin/stores/{id}`; add a store select to the filter row. |
| F7 | P2 | WCAG 1.4.1, H1 | Row severity | Outside the hero, a failed refund (customer owed money) and an informational "late payment refunded" look the same: same icon weight, same colour, newest-first order only. | Add a severity tag with text: "Needs action" (`text-error-brick border border-error-brick/40 rounded-full px-2 text-xs font-bold`) vs "For your information" (`text-dusk-ink`), and sort "Needs action" first. Never colour alone. |
| F8 | P3 | WCAG 2.4.6 / 4.1.2 | Row buttons | Five buttons named "Resolve" and five links named "Open order" with no context for screen-reader users moving by control. | `aria-label={`Mark ${title} on ${order} as resolved`}` and `aria-label={`Open order ${order}`}`. |
| F9 | P3 | DESIGN.md Don'ts (middle-dot meta strings; arrows on buttons) | Meta lines and "Open order" | Meta is "Paper & Pine · CH-000125 · Dec 12, 2026, 10:10 AM"; "Open order" carries a trailing arrow. | Render meta as separate items: `<ul className="flex flex-wrap gap-x-3 text-sm text-dusk-ink">` with `<li>`s (no dots); remove the arrow icon from the button. |
| F10 | P3 | Two Layers, H4 | "Open alerts" side panel | Awning Mist panel and display heading that wraps to two lines ("Open / alerts") at 1440. | Plain section with `border-t-2 border-night-ink`, heading `text-xl`, count `tabular-nums` at the end. |
| F11 | P3 | R1 | Resolved items | Four separate white bordered cards (~70px each) for one-line facts. | One list with hairline dividers (`divide-y divide-kerb-line`), each item on one line at ≥1080px. |

## Arabic / RTL
- Mirrors correctly: panels swap, list icons at the inline start, the "Open order" arrow points left ✓, Lalezar headings, Readex Pro text, Western digits, amounts as "‏87.96 US$" ✓.
- **Date format differs from English and from the Overview:** English shows "Dec 12, 2026, 9:40 AM"; Arabic shows "12/12/2026، 9:40 ص" (numeric, day/month ambiguous), while the Overview shows «10 ديسمبر». Use one formatter: `new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", numberingSystem: "latn" })` → «12 ديسمبر 2026، 9:40 ص».
- The meta line mixes Latin store name, order number and an Arabic date joined by middle dots; it reads "Paper & Pine · CH-000125 · 2026/12/12…" in a jumbled order. F9's separate `<li>` items (each in `<bdi>`) fix it.
- Resolution notes are English inside Arabic items (admin-written text); give them `dir="auto"`.
- "التنبيهات المفتوحة" wraps to two lines in the side panel (F10).
- No overflow at 1440px.

## Mobile (500px)
- One column: hero (~300px), type panel (~280px), list, resolved. Buttons stay ≥40px ✓; no overflow ✓.
- The first open alert in the list starts ~700px down; with F1/F2/F10 it would be on the first screen.
- Shell: see `overview.md` S3/S4.
