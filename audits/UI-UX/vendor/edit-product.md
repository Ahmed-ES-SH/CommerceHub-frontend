# Edit product — `/{locale}/vendor/products/{id}`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/products/301 (and `/ar/vendor/products/301`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (form) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: nothing was typed, moved, removed or saved; "Adjust stock" was not opened. Validation behaviour is the shared form's, seen on `add-product.md`.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | "All changes saved" in the save bar; current stock shown read-only beside "Adjust stock" |
| H2 Match system / real world | 3 | "Archived – Shoppers no longer see it. Past orders keep it." explains the consequence in plain words |
| H3 User control and freedom | 3 | Cancel, Back, reorder and Remove per photo; Archive is a status, not a delete |
| H4 Consistency and standards | 2 | Same broken "Back to products" pill as Add product (F1); on phones the "Add photos" tile jumps ahead of the main photo (F2) |
| H5 Error prevention | 3 | Stock can't be typed over (it goes through "Adjust stock"); first photo's "earlier" and last photo's "later" are disabled |
| H6 Recognition rather than recall | 3 | Real photos and a live preview; but the page title is "Edit product" with the product's name only as small grey text (F4) |
| H7 Flexibility and efficiency | 2 | Reordering is one step at a time with arrows (a drag handle is drawn but its keyboard use isn't evident); no save shortcut; no "next product" (F5) |
| H8 Aesthetic and minimalist design | 3 | Fuller and calmer than Add product; Status's third card sits alone on its row (F6) |
| H9 Error recovery | 3 | Shared inline validation (see Add product) |
| H10 Help and documentation | 3 | One help line per section |
| **Total** | **28/40 (70%)** | **Good** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Labelled fields and radio group, reorder/remove buttons named per photo ("Move photo 2 earlier", "Remove photo 2"); photo `alt` is only "Photo 1/2/3" (F3); phone visual order differs from DOM order (F2) |
| Performance | 3 | Four images (three photos + preview); renders quickly |
| Theming | 3 | Platform form, store colour and face only in the preview ✓; dashed cobalt add tile (see Add product F5) |
| Responsive | 2 | Stacks cleanly, but the photo grid reorders visually at 500px and the save bar takes ~130px (F2) |
| Implementation integrity | 2 | Shared form bugs (back pill, price-row alignment) and the phone order bug |
| **Total** | **13/20** | **Acceptable** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – mostly dense; ~180px of empty column under the preview, the Photos card has ~250px of empty card after the add tile, and the third Status card leaves half a row empty |
| R2 – photos on product and store cards | **Pass** – real product photos lead the Photos section and the preview; icons only for reorder, remove and drag (simple items) |

## Verdict
The strongest seller form: real photos with a clear "Main photo" tag, plain-language status cards, stock changed only through a deliberate "Adjust stock", and a preview in the store's own colour and face. It reads as a careful CommerceHub tool. Its problems are shared with Add product (header, back pill, price-row alignment) plus a phone-only photo order bug and weak photo descriptions for screen-reader users.

## What works
- Photo manager: "Main photo" tag on the first, per-photo earlier/later/remove buttons with the photo number in their names, disabled at the ends. In Arabic the arrows mirror correctly (earlier points right).
- Stock is read-only ("12") beside an "Adjust stock" line button, so a seller can't overwrite a live count by accident.
- Archived is explained by its consequence ("Shoppers no longer see it. Past orders keep it."), which prevents a delete-shaped mistake.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | H4, Implementation | "Back to products" pill | Arrow sits above the label and the text spills out of the pill (same component as Add product). | See `add-product.md` F1: `inline-flex items-center gap-2 h-9 whitespace-nowrap`, icon `size-4 shrink-0 rtl:rotate-180`. |
| F2 | P1 | WCAG 1.3.2 / 2.4.3, H4 | Photos grid at 500px | On phones the "Add photos" tile renders first (top-left) and the main photo second, while the DOM and the help text ("The first photo is the main one") put the main photo first. Keyboard and screen-reader order no longer match what's seen. | Remove the visual reordering (`order-first` / `grid-flow-dense` on the add tile at small sizes); keep the add tile last everywhere: `grid grid-cols-2 sm:grid-cols-4 gap-3` with the tile as the last `<li>`. |
| F3 | P2 | WCAG 1.1.1 | Photo thumbnails | `alt` is "Photo 1", "Photo 2", "Photo 3": a screen-reader user can't tell which photo is which before reordering or removing it. | Use the product name and position, plus vendor alt text when available: `alt={photo.alt || `${name}, photo ${i + 1}`}`; add an "Alt text" field per photo (small text input under each tile). |
| F4 | P2 | H6, R1 | Page header | `h1` is the generic "Edit product" in display size; the product name is a small grey line under it. With several tabs open, nothing big says which product this is. | Make the product name the `h1` (`font-display text-[clamp(1.6rem,2.4vw,2.2rem)]`) with a small "Edit product" kicker as plain `text-sm text-dusk-ink` (sentence case, not an eyebrow style), and put the 48px main photo beside it (`flex items-center gap-3`). |
| F5 | P3 | H7 | Photos reorder, save | Moving the third photo to first takes two presses per step; the drag handle icon suggests drag but its keyboard support isn't evident. No save shortcut, no "Save and go to next product". | Support drag with `@dnd-kit/sortable` (keyboard sensor: Space to lift, arrows to move, announced via `aria-live`), plus a "Make main photo" item. Add `Ctrl/Cmd+S`. |
| F6 | P3 | R1, H8 | Status radio cards | Three cards in a two-column grid: "Archived" sits alone on the second row, leaving half a row empty. | `grid grid-cols-1 sm:grid-cols-3 gap-3` with shorter descriptions, or a segmented control with the description of the selected status under it. |
| F7 | P3 | Content (sample data) | Photos 2 and 3 | The mug's second and third photos show dinner plates and bud vases from other products. It undermines trust in the photo manager in demos. | Fix the seed data so each product's gallery shows only its own photos. |
| F8 | P3 | R1 | Preview column | The preview card ends ~180px above the Basics card; the column is empty below it. | `lg:sticky lg:top-24 self-start` on the preview (same as Add product F6). |

## Arabic / RTL
- Mirrors correctly: side nav right, preview left, photo order runs right to left with the main photo at the inline start, reorder arrows mirror (earlier → right), back arrow points right, "USD" at the inline end ✓. Price in the preview reads "26.00 US$" ✓; Western digits ✓.
- Vendor content stays English (name, description) and keeps LTR direction inside the fields ✓, but the web address group reads backwards (prefix on the right, slug on the left): give it `dir="ltr"` (see `add-product.md`).
- The category select shows Arabic paths with ">" ("المنزل والمطبخ > أكواب وفناجين"); in RTL the ">" points the wrong way for a hierarchy. Use `<optgroup>` (see Add product F7) or "‹" in Arabic.
- In one full-page capture the logo did not render in the Arabic top bar (blank space beside "Copper Kettle"); it showed on the other Arabic pages. Possibly a load-timing issue; verify the logo has `priority` in the dashboard bar.

## Mobile (500px)
- Sections stack; photos in a two-column grid with controls under each photo ✓, but the add tile comes first (F2).
- Status cards stack full width ✓. Save bar ~130px with "All changes saved" on its own line (see Add product F8).
- Preview at the end at full width (~420px): on phones a compact row would do.
