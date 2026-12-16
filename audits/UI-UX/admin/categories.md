# Categories — `/{locale}/admin/categories`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/admin/categories (and `/ar/admin/categories`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (taxonomy editor) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: one "Edit" was opened (Arabic page, the hidden "Archived stationery" subcategory) to see the edit state, then cancelled. Nothing was added, saved, hidden, shown or deleted. The delete confirmation was not opened.

**Shell:** top bar, side navigation and page header as in `overview.md` (S1–S7 apply); "Categories" is the current nav item.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | "Loading categories…" status, "6 main categories · 17 inside them", product counts, "Hidden" badge with icon + text ✓; the preview misreports a hidden category (F1) |
| H2 Match system / real world | 3 | "Goes inside", "Nothing, make it a main category" — plain words ✓ |
| H3 User control and freedom | 2 | Edit has Cancel and focus returns to the row's Edit button ✓; but Edit moves the work to the top of the page, away from the row (F4); delete safety unverified (F7) |
| H4 Consistency and standards | 2 | The "Add a category" card silently becomes "Edit …" (F4); 23 identical Edit pills (F11); Awning Mist card headers (F8) |
| H5 Error prevention | 3 | Only main categories are offered as parents, with a one-line reason — the two-level rule is enforced by design ✓ |
| H6 Recognition rather than recall | 3 | Main categories have photos; English and Arabic names sit side by side ✓; bare count digits beside subcategory names (F10) |
| H7 Flexibility and efficiency | 2 | No search, no reordering, no photo change, counts don't open the products (F5) |
| H8 Aesthetic and minimalist design | 2 | Stretched cards with rows spread apart; a 400px preview panel that repeats the list (F2, F3) |
| H10 Help and documentation | 3 | Lede and helper text explain the two levels ✓ |
| H9 | n/a | No submit was made, so no error states were seen |
| **Total** | **23/36 (64%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Labelled fields, regions with headings, Edit buttons named with the category ("Edit Knitwear") ✓, focus moves to the edit heading and back to the Edit button on Cancel ✓; subcategory count may be read twice ("4, 4 products") (F10) |
| Performance | 3 | Six category photos; light page |
| Theming | 2 | Awning Mist card headers + Night Ink preview panel + white cards (F8); display-size counts (S2) |
| Responsive | 3 | Stacks cleanly at 500px; but the form and preview fill ~1,000px before the list (F3); page ~3,300px |
| Implementation integrity | 2 | Preview shows a hidden category as shopper-visible (F1); Stationery photo missing with no fallback (F6) |
| **Total** | **13/20** | **Acceptable** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the two-column card grid stretches each pair to the taller card, so "Food and drink" spreads 2 rows over the height of 3 and "Home and kitchen" spreads 3 rows over the height of 4 (~60px gaps between rows); the shopper preview takes ~400px for 12 chips; on phone the list starts ~1,100px down |
| R2 – photos on product and store cards | **Pass (one gap)** – not a product or store page, but each main category shows a photo ✓ and subcategories are plain text rows (right for simple items). "Stationery" shows an empty grey tile (F6) |

## Verdict
A tidy, bilingual taxonomy page that gets the hard part right: the two-level rule is built into the form, both languages are edited together, and hidden categories are marked in words. It loses on layout and workflow: the list is pushed below a form and a preview, the grid stretches cards into gaps, editing a row far down jumps you to the top of the page, and the "What shoppers will see" preview shows a hidden category as visible.

## What works
- Both names in one form; the Arabic page puts the Arabic field first (Equal Languages ✓).
- Parent picker lists only main categories, with the reason under it.
- Edit state shows a Hide/Show action beside a separate Error Brick "Delete category" text link — destructive action set apart ✓.
- Focus handling on Edit/Cancel is correct.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | H1, Implementation integrity | "What shoppers will see" while editing | Editing the hidden "Archived stationery" switches the preview to Stationery's children and lists "Archived stationery" among them, as if shoppers see it — the row itself says "Hidden". | Filter the preview with `children.filter(c => !c.hidden)`; if the edited item is hidden, show it as a dashed chip (`border border-dashed border-kerb text-ink/60`) labelled "Hidden — shoppers won't see this". |
| F2 | P2 | R1, H8 | "All categories" grid | `grid-cols-2` stretches each card to its neighbour's height and the sub-list spreads its rows to fill it, leaving ~60px gaps (Food and drink, Home and kitchen, Garden). | Add `items-start` to the grid and remove `flex-1`/`justify-between` from the list; better, use one full-width tree list (main row + indented sub rows, `ps-12`) so 23 rows fit in ~1,000px with no gaps. |
| F3 | P2 | R1, H8, Market Light | Add form + preview above the list | A ~400px form and a ~400px preview panel sit above the list on every visit; on phone the list starts ~1,100px down. The preview repeats the list's main names. | Put "Add category" as the page's one marigold button in the header; open the form in a side sheet (`fixed inset-y-0 end-0 w-[420px]`, full-screen below `sm`). Show the preview only inside that sheet, for the parent being edited. The list becomes the first thing on the page. |
| F4 | P2 | H3, H4 | Edit | Edit loads the row into the top card, whose heading silently changes from "Add a category" to "Edit …". Editing "Garden tools" means jumping ~1,500px up; after Cancel you're back at the row, but during the edit the row is out of view. | Edit in place: the row expands into a compact inline form (`<li>` → two inputs + parent select + Save/Cancel), or use the same side sheet as F3 with the title "Edit {name}". Keep the list visible. |
| F5 | P2 | H7 | List | No search or filter, no way to reorder (order decides the shop menu), no photo field in the edit form, and product counts don't open the products. | Add a search box (shared `AdminSearch`, see `users.md` F6); make counts links to the product list filtered by category; add "Move up / Move down" buttons (or a drag handle with keyboard support); add an image field with preview to the form. |
| F6 | P2 | R2, Implementation integrity | Stationery card | The photo is missing and an empty grey square shows. | `<Image onError={() => setFailed(true)}>`; on failure render the category's line icon (`size-8 text-ink/50`) on Pavement Deep, `aria-hidden`; make a photo required when creating a main category. |
| F7 | P1 | H5, Error Brick | "Delete category" | The confirmation was not opened, so it is unverified whether deleting a category with products or subcategories is blocked or explained. | Use an `AlertDialog` naming what is affected ("12 products and 3 subcategories"); disable delete while products > 0 and offer "Hide instead"; confirm button `bg-[#b42318] text-white`, focus starts on Cancel. |
| F8 | P3 | Theming, DESIGN.md (Awning Mist is only for the awning lede; no identical bordered cards) | Card headers, preview | Main-category headers use Awning Mist; preview panel Night Ink; white cards with borders — three container styles. | Header rows `bg-white border-b border-kerb` (or Pavement Deep); preview as a plain section in the sheet (F3). |
| F9 | P3 | Shell S2, Own Type | Page header | Display-size h1 plus display-size "6 main categories 17 inside them" take ~140px (two lines on phone). | `text-2xl` h1; counts as one line of body text (`text-sm text-ink/70`) under it. |
| F10 | P3 | H6, WCAG 1.3.1 | Subcategory counts | A bare "4" sits next to each name; the accessible text also includes "4 products", so the digit may be read twice. Sighted users must guess what "4" means. | Show "4 products" in `text-xs text-ink/60` and drop the bare digit, or mark the digit `aria-hidden="true"`. |
| F11 | P3 | H8, R2 (icons for simple items) | Edit buttons | 23 identical outlined "Edit" pills dominate the right edge. | Use a small pencil icon button (`size-9 rounded-full`, `aria-label="Edit {name}"`) — a simple item, so an icon fits R2. |

## Arabic / RTL
- Mirrors correctly: nav on the right, form fields with Arabic first, preview lists Arabic chips first, category rows put the Arabic name at the start and the English name in the middle ✓.
- Plurals are correct («12 منتجًا», «منتجان», «لا منتجات») — better than English "0 products" ✓.
- Western digits ✓; Readex Pro body, no tracking seen ✓; no overflow at 1440px.
- The Arabic h1 is much smaller than the English display h1 — fine, but it shows the English one is oversized (F9).

## Mobile (500px)
- Header counts wrap to two display lines; form, then preview, then the list (~1,100px down) (F3).
- Cards stack; sub rows show English over Arabic with count and Edit at the end ✓. Page ~3,300px.
- Shell: see `overview.md` S3/S4.
