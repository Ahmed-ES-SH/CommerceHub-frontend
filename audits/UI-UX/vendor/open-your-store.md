# Open your store — `/{locale}/vendor/create-store`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/create-store (and `/ar/vendor/create-store`) · **Signed in as:** the site's demo shopper (an account without a store, which is who this page is for) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (onboarding form) · **Method:** see `../METHOD.md` · **Checked:** 2026-12-16

A sample name was typed in each language to see the live preview and web address. Nothing was sent: "Send for review" was not pressed, and the form was left without saving.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 4 | Live preview of the shopfront, bag and directory card; a character count; the web address is checked as you type ("This address is available"). |
| H2 Match system / real world | 3 | No category field, though stores show a category everywhere (F3). Step 2 says to add the logo later while the logo field is here (F6). |
| H3 User control and freedom | 3 | Leaving the page asks before throwing the form away ✓. |
| H4 Consistency and standards | 3 | Colour and type pickers match the store theme page. |
| H5 Error prevention | 3 | The web address warns "You can't change it later", but an Arabic name becomes a hard-to-read address (F2). |
| H6 Recognition rather than recall | 3 | Every typeface option shows the store's own name. |
| H7 Flexibility and efficiency | 3 | The web address fills itself from the name and can be edited. |
| H8 Aesthetic and minimalist design | 2 | The preview panel is stretched with about 300px blank, and the send button sits far from the form (F4, F5). |
| H9 Error recovery | n/a | Errors were not triggered (sending was out of scope). |
| H10 Help and documentation | 3 | "Good to know" gives the one-store rule, payments and the 5% fee. |
| **Total** | **27/36 (75%)** | **Good** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Colour swatches have names ("Paprika", «أحمر بابريكا»), typefaces are a labelled radio group, the address check uses a `status`. Required fields aren't marked (F9). |
| Performance | 3 | Light form; live preview updates as you type without lag. |
| Theming | 4 | The preview shows the store layer exactly as DESIGN.md describes (Canopy, Own Type, Contrast Pair note). |
| Responsive | 3 | At 500px the preview moves under the form ✓, so the shopper can't see it while typing. |
| Implementation integrity | 3 | The Arabic typeface note is honest; initials on the directory card are odd (F7). |
| **Total** | **16/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the preview panel is stretched to the form's height with about 300px blank, and "What happens next" and "Good to know" are two separate bands |
| R2 – photos on product and store cards | **Fail** – the form has no store photo. The directory preview shows initials ("OS"), so every store card on the site ends up without a photo (cross-site issue 1 starts here) |

## Verdict
The best form on the site for feedback: the shopfront, bag and directory card change as you type, and the web address is checked live. It is missing the one field your rule 2 depends on, a store photo, and it turns Arabic names into web addresses that can't be changed later.

## What works
- Live preview of all three places the store appears (shopfront, bag, directory).
- Web address filled from the name, checked live, with a clear warning that it's permanent.
- The colour picker promises a readable text colour (Contrast Pair rule).
- The Arabic page says plainly that Arabic names use Readex Pro in every typeface.
- Leaving with unsent changes asks first.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R2 | "Your store" fields | There is a logo field but no store photo. The directory preview then shows initials, and every store card on the site has no photo. | Add "Store photo" (a wide cover, 1600×900, up to 4 MB) beside Logo, with a crop preview. Show it in the shopfront glass and on the directory card (`next/image`, `object-cover`). Make it required before review, or at least strongly suggested. |
| F2 | P1 | H5, Equal Languages | Web address from an Arabic name | «بيت الزيتون» becomes `byt-alzytwn` (vowels dropped), marked "available" and "can't change it later". Shoppers and the seller can't read it. | When the name has Arabic letters, don't fill the address. Ask for it with a hint ("Use Latin letters, for example beit-al-zaytoun") and show the full address (`commercehub…/s/…`). Ask the seller to confirm it before sending. |
| F3 | P2 | H2 | Form | No category, though stores show one on the home page and in search ("Home and kitchen", «ملابس»). | Add a required "What do you sell?" select with the platform categories. |
| F4 | P2 | R1, H8 | "Your shopfront" preview | The dark panel is stretched to the height of the two form cards: about 300px empty under the previews. | Make it sticky and its own height: `lg:sticky lg:top-24 lg:self-start`. |
| F5 | P2 | H8 | "Send for review" | The button sits at the right end of "Good to know", below "What happens next", about 200px under the last field. | Put "What happens next" and "Good to know" in one compact band above the form, and end the form with the button (`justify-end`, on a sticky bar at narrow widths). |
| F6 | P2 | H2 | "What happens next", step 2 | Says "Add your logo and products while you wait", while the logo field is on this page. | "Add products while you wait", or make the logo optional here and say so. |
| F7 | P3 | H6 | Directory preview | Initials are "OS" for "Olive Loom Studio" (first and last word) and «با» for «بيت الزيتون» (two letters of different words). | Use the first letter of the first two words ("OL"), and one letter for Arabic names («ب»). F1's photo replaces initials anyway. |
| F8 | P3 | H2 | Store name | 20 characters is tight ("Olive Loom Studio" already uses 17). | Allow 32 and let the canopy text scale down (`text-[clamp(…)]`). |
| F9 | P3 | WCAG 3.3.2 | Store name, web address, description | Required fields aren't marked. | Add "Required" to the labels (or "Optional" to the others) and `aria-required`. |

## Arabic / RTL
- Mirrors correctly: form on the right, preview on the left, swatches and typeface grid in RTL order. The web address box stays left-to-right ✓.
- Colour names are translated («أزرق مخضرّ», «خردلي») ✓.
- The bag preview's label («كيس متجرك») overlaps the bag drawing before a name is typed.
- See F2 for the Arabic web address.

## Mobile (500px)
- Form, then preview, then the two info bands, then the button. The preview is far below the name field, so the shopper can't see it update. Show a small sticky preview strip (store name in its face on its colour) at the top of the form on phones.
- The canopy's four mini shopfronts are cut to "Paper & P…", "Salt Lane…": decorative, but they add height.

## Signed-out visit
- Signed out, this was the only seller page that redirected to sign-in (with `?next=` kept), and the sign-in page doesn't say why. Say "Sign in to open your store" there (see `../auth/sign-in.md`).
