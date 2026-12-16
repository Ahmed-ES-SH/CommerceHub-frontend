# Store settings — `/{locale}/vendor/settings`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/settings (and `/ar/vendor/settings`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (settings form + previews) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only. The page **saves automatically** ("All changes saved"), so nothing was typed; "Copy link" and "Add logo" were not pressed (Delete store is disabled on this sample store).

Shared shell issues (top bar, 64px display title, logo on phones): see `overview.md`.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 2 | Store status is clear ("Active, shoppers can visit and buy, approved on Nov 9, 2026"), but saving is only "All changes saved" at the bottom (F4) |
| H2 Match system / real world | 4 | Honest reasons: "The address can't be changed, so saved links keep working", "We never crop your logo", "Shoppers see your initials until you add a logo" |
| H3 User control and freedom | 2 | The store name and description save as you type, with no undo; the name appears everywhere (F4) |
| H4 Consistency and standards | 2 | Initials badge where DESIGN.md says none is needed; autosave here vs draft + Publish on the landing page; Arabic dates in a different format (F1, F4, Arabic) |
| H5 Error prevention | 4 | Locked web address with a reason, 20-character name limit with a counter, Delete disabled with the reason ("has orders, so it can't be deleted") ✓ |
| H6 Recognition rather than recall | 3 | "Where shoppers see it" shows the front, directory row and bag with the current name |
| H7 Flexibility and efficiency | 2 | No store photo, and "Copy link" is broken (F1, F3) |
| H8 Aesthetic and minimalist design | 2 | A ~230px tinted square for two initials, an empty shopfront window, "Active" set in the display face at ~50px (F2, F6, F7) |
| H9 Error recovery | n/a | Not tested (autosave) |
| H10 Help and documentation | 3 | Short help under each field |
| **Total** | **24/36 (67%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 2 | Every field's name is doubled in both languages ("Store name Store name", "Add logo Add logo"); the save status isn't a live region; disabled Delete has its reason in a `status` ✓ |
| Performance | 4 | No photos; fast |
| Theming | 3 | Platform layer for controls, store colour and face only in previews ✓; initials badge and display-size "Active" drift from DESIGN.md (F1, F7) |
| Responsive | 2 | "Copy link" becomes a full-width pill with the icon stacked over the label; previews other than the front are dropped |
| Implementation integrity | 2 | "Copy link" layout is broken in both languages and at both widths; Arabic approval date uses a numeric format unlike other pages |
| **Total** | **13/20** | **Acceptable** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the logo card is a ~230px tinted square holding "CK"; the shopfront preview's glass is an empty ~150px panel; the bag column and the space under the directory row are mostly empty; the status card uses ~50px type for one word. At 500px the logo square sits at half width with empty space beside it |
| R2 – photos on product and store cards | **Fail** – there is no way to add a store photo (cover or shopfront image) on this page, so the store's directory row and previews fall back to a "CK" initials badge; the only image slot is the logo |

## Verdict
The page explains its rules well (locked address, why delete is disabled) and shows the seller where their name appears. But it is the root cause of the R2 problem across the platform: a store can't have a photo, so store cards everywhere fall back to initials. Add a store photo, shrink the logo slot, fix "Copy link", and decide how changes to the store's public identity are confirmed.

## What works
- The locked web address is shown with a lock, the word "Locked" and the reason, and a copy action next to it.
- "Delete store" is disabled for a store with orders, and the page says why and what customers keep. Clear and safe.
- "Where shoppers see it" previews the name in the store's own face on the front, in the street directory and on the bag, with a link to change colour and typeface.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R2, DESIGN.md (Store Directory) | Logo section / missing store photo | The only image a store can add is a logo; there is no store photo. Store cards in the directory, the theme preview and here fall back to a "CK" initials badge, which DESIGN.md says isn't needed and R2 rules out for store cards. | Add a "Store photo" field above Logo: a 16:9 drop area `aspect-video rounded-[14px] border-2 border-dashed border-kerb-line` showing the current photo with `object-cover`, "Replace" / "Remove" line-small buttons, help "Shown on your store card and in the street directory. At least 1200 px wide." Use it on store cards (R2 wins over DESIGN.md's type-specimen directory). Without logo, drop the initials badge and let the name in its face lead. |
| F2 | P2 | R1, H8 | Logo card | A ~230px tinted square holds two initials; the "Add logo" button and two help lines sit under it. | One row: `flex items-center gap-4` with a 96px slot (`size-24 rounded-[14px] bg-pavement-deep`), then the button and help (`text-sm text-dusk-ink`). Saves ~150px and makes room for F1. |
| F3 | P2 | Implementation, H7 | "Copy link" button | The icon sits on top of the label and crosses the pill's border; at 500px the pill goes full width under the field with the same stacking; Arabic is the same. | `<button className="inline-flex items-center gap-2 h-11 px-4 rounded-full border-2 border-night-ink whitespace-nowrap"><CopyIcon className="size-4 shrink-0" aria-hidden />{t('copyLink')}</button>`; keep it beside the field on phones (`flex gap-2`, field `min-w-0 flex-1`). Announce "Link copied" in a `role="status"` toast. |
| F4 | P1 | H1, H3, H4 | Store name and description | Changes save as you type and go live everywhere the store name appears (front, directory, bags, emails), with only a line at the bottom saying "All changes saved". | Give this form a sticky "Save changes" (marigold, enabled when dirty) + "Cancel" bar with "Shoppers see the new name as soon as you save", like Add coupon; or keep autosave on blur with a visible per-field "Saved" and an Undo toast. Use one model across Theme, Settings and Edit coupon. |
| F5 | P2 | WCAG 4.1.2 | All fields, "Add logo" | Accessible names are doubled in both languages ("Description Description", «الوصف الوصف»). | One naming source per control (`<label htmlFor>` only); for the visually hidden file input, `aria-label` on the input and `aria-hidden` on the decorative label. |
| F6 | P2 | R1, R2 | "Where shoppers see it" | The front's window is an empty pink panel; the bag column is mostly empty space; the three previews take ~300px. | Show the front with the store photo or product photos in the window (same component as `store-theme.md` F2), or crop the preview to the fascia only (`h-24`), since this page changes the name, not the window. Put the three previews in one row `grid grid-cols-3 items-end gap-4` capped at ~180px. |
| F7 | P3 | H8, Operate mode | "Store status" card | "Active" is set in the display face at ~50px inside a Night Ink card; it is a status, not a headline. | `<div className="flex items-center gap-3"><StatusPill tone="done">Active</StatusPill><p className="text-sm">Shoppers can visit and buy. Approved on Nov 9, 2026.</p></div>` on white, ~56px tall; keep Night Ink for a suspended or pending store that needs action. |
| F8 | P3 | H10 | Page scope | Things sellers expect in store settings weren't found here: store category (it drives the category icon), contact email, time zone (coupon dates depend on it, see `add-coupon.md` F7), shipping and returns. They may live elsewhere; nothing on this page points to them. | Add a "More settings" list of links at the end, or sections for Category and Time zone (`<select>` with the store's zone, used by coupons and order dates). |

## Arabic / RTL
- Mirrors correctly: details form on the right, logo on the left, "/s/" prefix and the lock stay in a LTR field ✓, previews start at the right ✓, Readex Pro and the Arabic display face, no tracking ✓.
- **"Copy link" is broken here too** (icon above the label, crossing the border) (F3).
- **Approval date format:** Arabic shows "2026/11/09" (numeric) where every other seller page writes "11 ديسمبر 2026". Format with `Intl.DateTimeFormat(locale, { dateStyle: 'medium', numberingSystem: 'latn' })` like the rest.
- The English description inside the Arabic directory preview should carry `dir="auto"`.

## Mobile (500px)
- One column: details, logo, shopfront preview, "Change color and typeface", status, Delete ✓. The directory and bag previews are dropped.
- "Copy link" breaks onto its own full-width row with the stacked icon (F3); the logo square sits at half width with empty space beside it (F2).
- Not verified at 390px.
