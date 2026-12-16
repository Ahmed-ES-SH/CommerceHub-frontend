# Store theme — `/{locale}/vendor/theme`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/theme (and `/ar/vendor/theme`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (picker + live preview of the store layer) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only. The page **saves automatically** ("All changes saved"), so no swatch, colour or typeface was changed: changing one would have changed the live store theme. The preview was judged in its current state (Paprika, Condensed).

Shared shell issues (top bar, 64px display title, logo on phones): see `overview.md`.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 2 | The only feedback is "All changes saved" at the bottom of the page; nothing says the change is already live for shoppers (F1) |
| H2 Match system / real world | 4 | "Colors we work out for you": "White, because it is easy to read here", "A darker shade of your color", "Window glass" — the store vocabulary, explained plainly |
| H3 User control and freedom | 2 | No undo, reset or draft: a click on a swatch restyles the live store (F1) |
| H4 Consistency and standards | 2 | The landing page beside it uses draft + Publish, this page saves live; the side nav highlights "Landing page" here (F1, F6) |
| H5 Error prevention | 3 | Text colours are worked out automatically so any colour stays readable (Contrast Pair Rule) ✓ |
| H6 Recognition rather than recall | 4 | Shows every surface the theme touches: shopfront, bag, directory row, product card, headings, newsletter box |
| H7 Flexibility and efficiency | 3 | Seven swatches, a colour picker and a hex field; typeface options set in their own face |
| H8 Aesthetic and minimalist design | 3 | Handsome and on-brand; empty space in the typeface card and the headings sample (F5) |
| H9 Error recovery | n/a | Invalid hex not tested (autosave) |
| H10 Help and documentation | 3 | "Any color works. We choose a text color that stays readable on it." |
| **Total** | **26/36 (72%)** | **Good** (72%, just over the line) |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 2 | Swatches and typefaces are real radios ✓, but in English every name is doubled ("Paprika Paprika", "Copper Kettle Condensed Copper Kettle Condensed"); Arabic names are fine. Save status isn't a live region; the preview product card has a working "Add" and links (F4, F8) |
| Performance | 3 | Loads all six store faces for the type options, which this page needs |
| Theming | 3 | The best Two Layers page so far: store colour and face only in previews, marigold ring on the selected swatch, type options in their own face, Night Ink maker panel ✓. The directory preview uses an initials badge DESIGN.md says isn't needed (F3) |
| Responsive | 3 | At 500px the shopfront preview moves to the top, then the controls; bag and directory previews are dropped |
| Implementation integrity | 3 | Coherent; save model and label wiring are the gaps |
| **Total** | **14/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the typeface card stretches to the shopfront panel's height and leaves ~120px empty; the "Headings" sample is a ~240px box for one line; at 500px the product card sample takes half the width with the other half empty |
| R2 – photos on product and store cards | **Partial** – the product card sample uses a real photo ✓, but the shopfront window shows three category line icons (mug, plate, bowl) instead of the store's products, and the directory row shows a "CK" initials badge instead of the store's logo or photo (F2, F3) |

## Verdict
This page is where CommerceHub's identity shows most clearly in the seller tools: the seller sees their own front, bag and directory row change with their colour and lettering, and the page explains the colour maths in plain words. Two things undercut it. It changes the live store on every click with no way back, unlike the landing page next to it. And the preview shows icons and initials where the real store shows photos, which is both an R2 miss and a less convincing preview.

## What works
- One page shows every place the theme lands: front, bag, street directory, product card, headings and newsletter box, each in the store's colour and face. The seller doesn't have to imagine the result.
- "Colors we work out for you" turns the Contrast Pair Rule into four labelled samples (your colour, text on it, text on light areas, window glass). Accessibility is built in rather than left to the seller.
- Swatches follow DESIGN.md (circles, marigold ring when selected) and each typeface option is set in that face.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | H1, H3, H4 | Whole page, "All changes saved" | Every swatch or typeface click is saved and goes live at once; the only feedback is a line at the bottom of the page. The landing page, one click away, uses a draft and a Publish button. | Put the theme in the same draft as the landing page: show the shared "Shoppers can't see your latest changes yet" bar (compact, see `landing-page-builder.md` F2) with Publish at the top of this page. If it must stay instant, add "Undo" in a toast after each change and a "Reset to published" line button, and move the save status to the header (`role="status"`). |
| F2 | P1 | R2, DESIGN.md (open front) | "Your shopfront" preview | The window glass holds three category line icons. DESIGN.md's open front shows the store's products as photos on plinths; line icons are only for categories and photo fallbacks. The preview is less real than the storefront it represents. | Render the same `OpenFront` component the storefront uses, with up to three plinths: product photo `size-[84px] object-cover` in a 3px white frame on a stepped plinth, price tag below. Fall back to the category icon only for a product without a photo. |
| F3 | P2 | R2, DESIGN.md (Store Directory) | "In the street directory" preview | The row shows a "CK" initials badge. DESIGN.md: a store with a logo shows it (40px), otherwise the name in its own face is the mark and no initials badge is needed. R2 asks for a store photo or logo. | Show the uploaded logo (`h-10 w-auto`) or the store's cover photo as a 56px thumbnail (`size-14 rounded-[8px] object-cover`); with neither, drop the badge and let the name in its face lead. Link to Store settings to upload a logo. |
| F4 | P2 | WCAG 4.1.2 | Colour and typeface radios (English) | Accessible names are doubled in English only ("Teal Teal", "Copper Kettle Serif Copper Kettle Serif"), so a screen reader reads each option twice. | Use one naming source: `<input type="radio" aria-labelledby={labelId}>` without also wrapping the text in a `<label>`, or the reverse. Typeface: name it "Serif" with `aria-describedby` pointing at the sample. |
| F5 | P2 | R1, H8 | Typeface card, "Headings" sample | The typeface card stretches to the preview panel's height (~120px empty under the tiles); the headings sample is a ~240px grey box holding one line. | `items-start` on the controls / preview grid; headings sample `py-6` with no fixed height. On phones put the product card and newsletter samples in `grid grid-cols-2 gap-3` so the product card doesn't sit alone at half width. |
| F6 | P3 | H4 | Side navigation | Store theme has no nav item; "Landing page" is highlighted instead, and the page is reachable only from the builder's header link. | Add "Store theme" as an indented sub-item under "Landing page" (`ps-9 text-sm`) with `aria-current="page"` here, or rename the group "Store page" with two children (Page sections, Theme). |
| F7 | P3 | H10, Contrast Pair | "Colors we work out for you" | The page promises readable text for "any color" but doesn't show the result. For a very pale custom colour the seller can't see that the text colour was darkened. | Add the ratio under each "Aa" sample (`text-xs tabular-nums text-dusk-ink`: "Contrast 5.1 to 1") and a short note when `tx` had to be darkened ("We darkened your color for text so it stays readable"). |
| F8 | P2 | H5, WCAG 2.4.3 | "On your page" product card | The sample card links to the live store and has a working "Add" button. A click leaves the theme page or adds to the seller's own bag. | Render the sample with `inert` (and `aria-hidden` plus one sentence describing it), same fix as `landing-page-builder.md` F6. |

## Arabic / RTL
- Mirrors correctly: controls on the right, preview on the left, swatch order starts at the right, the hex field stays LTR, the shopfront name sits at the inline start of the fascia, the directory row's post and badge move to the right ✓. Arabic option names are single (no doubling) ✓. Readex Pro and the Arabic display face, no tracking ✓.
- Typeface options show the Latin store name only. An Arabic-speaking seller can't see how an Arabic store name would look (DESIGN.md: it falls back to Readex Pro at the face's weight). In `/ar`, add a second line in each option with the Arabic sample (`<span lang="ar" className="font-[Readex_Pro]">`).
- The English directory description sits inside an Arabic row; it keeps its own direction ✓.

## Mobile (500px)
- The shopfront preview comes first (fascia + window), then Color, Typeface, "Colors we work out for you" (2×2) and "On your page" ✓.
- The bag and directory previews are not shown on phones; keep at least the directory row (one line) so the seller sees the name in the street.
- The product card sample is half width with the other half empty (F5).
- Not verified at 390px.
