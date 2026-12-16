# Landing page builder — `/{locale}/vendor/landing-page`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/landing-page (and `/ar/vendor/landing-page`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (builder: section list, section editor, live preview) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: switched the preview between Desktop and Mobile and, at 500px, opened the Hero editor and went back. No field was typed in (the draft saves itself), nothing was moved, added or removed, and Publish was not pressed. "Add a section" and "Choose a photo" were not opened.

Shared shell issues (top bar, logo on phones, "Landing page" vs «صفحة المتجر»): see `overview.md` F8, F9, F12.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Clear draft state: "Shoppers can't see your latest changes yet. Draft saved at 1:40 PM. Last published on Dec 2, 2026."; the preview marks the section being edited |
| H2 Match system / real world | 3 | Section types are builder words (Hero, Banner, Categories grid) but each row shows its own headline, so the seller recognises it |
| H3 User control and freedom | 3 | Draft / Publish separation keeps the live page safe; no "Discard changes", "See live page" or undo (F5) |
| H4 Consistency and standards | 2 | Section headings at the public site's headline size, unlike every other seller page; the preview is a fully working storefront (F2, F6) |
| H5 Error prevention | 3 | Nothing goes live without Publish; first/last move buttons disabled; character counters (30 of 80) |
| H6 Recognition rather than recall | 2 | The editor opens below the list, out of view of the preview; the photo field doesn't show the photo in use (F3, F4) |
| H7 Flexibility and efficiency | 3 | Drag handles plus Move up / Move down buttons, click-to-edit on the preview ("Edit Hero" overlays), Desktop / Mobile preview |
| H8 Aesthetic and minimalist design | 1 | An ~80px display headline in the status banner, ~70px "Sections" and "Preview of your draft", and ~850px of empty pavement under a ~380px preview (F1, F2) |
| H9 Error recovery | n/a | Not tested (no typing) |
| H10 Help and documentation | 2 | Field help exists (character counts, link example), but nothing says what each section type is for (Add a section not opened) |
| **Total** | **22/36 (61%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Move buttons named with the section ("Move Hero down"), disabled at the ends ✓; publish state is a `status` ✓; counters next to fields ✓; the preview iframe exposes a working shop (Add to bag, links, filters) to keyboard users (F6) |
| Performance | 3 | The preview loads the whole storefront with all product photos inside an iframe; acceptable on desktop |
| Theming | 2 | Anybody at headline/display size on a tool page and in a status banner; Operate mode should be quiet (F2). Store colour and face appear only in the preview ✓ |
| Responsive | 3 | At 500px: Edit / Preview tabs, list → editor with "Back to sections", sticky "Changes not published" bar with Publish ✓ |
| Implementation integrity | 3 | Solid builder model; layout grid and heading scale are the weak spots |
| **Total** | **14/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Fail** on desktop: the preview card ends ~750px down while the list + editor column runs to ~2,000px, leaving ~850px of empty pavement beside the editor; the preview itself is only ~380px tall; the banner and headings are oversized. **Pass** at 500px (tabbed Edit / Preview, compact rows) |
| R2 – photos on product and store cards | **Pass** with a note – the preview shows the store's real photos and product photos; the section list uses simple type icons (simple items ✓). The Hero editor's photo field shows no thumbnail of the current photo (F4) |

## Verdict
The model is right: draft vs published, a section list with reorder, click-to-edit on the preview, a phone preview. The layout and type scale work against it. On a 1440px screen the seller sees a giant "Shoppers can't see your latest changes yet", two poster-size headings and a small preview, then scrolls to find the editor below the list while the right column stands empty. Put list, editor and preview side by side at screen height and calm the headings, and this becomes a Good builder.

## What works
- The publishing banner states the consequence ("Shoppers can't see your latest changes yet"), when the draft was saved and when the page was last published, with one marigold "Publish".
- Every section row shows its type icon, type name and its own headline; reorder works by drag or by named buttons, and the ends are disabled.
- The preview marks the section being edited and offers "Edit {section}" overlays, so the seller can click what they see.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R1, H8, H6 | Builder layout at 1440px | Two columns: list then editor stacked on the left (~1,900px), preview on the right ending at ~750px with a ~380px-tall frame. ~850px of empty pavement sits beside the editor, and the seller can't see the preview while editing below the fold. | Three panes at screen height: `grid lg:grid-cols-[18rem_minmax(0,22rem)_minmax(0,1fr)] gap-4 h-[calc(100dvh-8rem)]`; list and editor each `overflow-y-auto`; preview `sticky top-20` with the iframe `h-full w-full`. Below 1280px: list + editor in one column with the editor as an expanding row under the selected section, preview sticky beside it. R1 wins over DESIGN.md's generous spacing. |
| F2 | P1 | H8, Theming, Operate mode, DESIGN.md hierarchy | Status banner, "Sections", "Preview of your draft", "Edit Hero" | The banner sentence is set in Anybody at ~80px over two lines; section headings at ~70px. DESIGN.md reserves Display for the hero and Headline for public sections; a tool's status and panel titles should read at a glance, not shout. The Arabic page uses much smaller headings, so the two languages differ. | Banner: one 56px row `flex items-center gap-3 rounded-full bg-night-ink text-white px-5 h-14`, text `text-base font-semibold` + `text-sm text-ink-mist` for "Draft saved at…", Publish at the end. Panel titles: `font-display text-xl` (Arabic `text-xl` in Lalezar), counts inline (`text-sm text-dusk-ink ms-2`). Saves ~250px above the work area. |
| F3 | P2 | H6, H7 | Selecting a section | Clicking a section in the list or "Edit Hero" in the preview opens the editor below the list, out of view; nothing moves focus to it. | With F1 the editor pane is always visible. Also on select: `editorRef.current?.scrollIntoView({ block: 'start' })` and focus the editor heading (`tabIndex={-1}`), announcing "Editing Hero" via the existing `status`. |
| F4 | P2 | R2, H6 | Hero editor, "Photo (optional)" | The field shows only "Choose a photo", while the preview shows a hero photo. The seller can't tell if a photo is set, which one, or how to remove it. | Show the current photo: `<Image className="size-24 rounded-[14px] object-cover" …/>` with "Replace" (line-small) and "Remove" (text button) beside it; when empty, a 96px dashed Kerb Line box with "Choose a photo". Add a 40px thumbnail at the start of list rows for photo sections (Hero, Text and image). |
| F5 | P2 | H3 | Publishing banner | No way to throw away the draft, compare with the live page, or undo a removed section. | Add a line-small "Discard changes" (confirm dialog) and a "See live page" link next to Publish; after "Remove section", show a toast "Removed FAQ" with an "Undo" link (Night Ink pill, `role="status"`, 6s). |
| F6 | P2 | H5, H4, WCAG 2.4.3 | Preview iframe | The preview is the real storefront: "Add" puts items in a bag, product links and category filters work, and every one is tabbable. A seller can add to their own cart or navigate the preview away from the page they're editing. | Render the storefront with a `preview` prop that turns commerce controls into inert look-alikes (`<button disabled aria-hidden>` or `pointer-events-none` + `tabIndex={-1}`) and routes clicks on a section to "select this section". Give the iframe a `title="Preview of your draft"`. |
| F7 | P3 | H7 | Section rows | No way to hide a section temporarily (seasonal banner) without removing it. | Add a visibility switch per row (`role="switch"`, `aria-label={`Show ${name}`}`) and dim hidden rows (`opacity-60`), excluded from the preview. |
| F8 | P3 | H2 | Page subtitle | "The first page shoppers see at /s/copper-kettle." shows a raw path. | "The first page shoppers see in your store." with a "See live page" link (F5). |

## Arabic / RTL
- Mirrors correctly: list on the right, preview on the left, row icons at the inline start, Move up / Move down stay vertical (not mirrored) ✓, "انشر" at the inline end of the banner ✓. Arabic headings use the Arabic display face at sensible sizes, Readex Pro text, no tracking ✓. Editor inputs keep the English vendor text left-aligned ✓.
- **Link help scrambles:** "صفحة داخل CommerceHub، مثل /s/copper-kettle/products/seconds-mug." breaks the path across lines with the slash-separated parts reordered. Wrap the example in `<bdi dir="ltr" className="whitespace-nowrap">` (or `<code>`).
- **Vendor text in the preview inherits RTL:** the English hero headline and description sit right-aligned in the Arabic preview. Add `dir="auto"` to vendor text in the storefront components (this also fixes the real Arabic storefront).
- The two languages size headings differently (F2).

## Mobile (500px)
- Edit / Preview tabs; the list is compact (icon, type, headline, two move buttons); tapping a section opens its editor with "Back to sections" ✓. A floating Night Ink bar "Changes not published" + full-width Publish stays at the bottom ✓.
- The floating bar covers ~110px of the list (the eighth section's row sat under it); add `pb-32` to the list container.
- Not verified at 390px.
