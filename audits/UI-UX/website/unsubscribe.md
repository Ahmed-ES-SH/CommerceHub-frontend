# Unsubscribe — `/{locale}/unsubscribe?store=…&email=…&signature=…`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/unsubscribe with the sample `store`, `email` and `signature` parameters (and the `/ar` version), plus `/en/unsubscribe` with no parameters (the broken-link state). Looked at only: the Unsubscribe button was not pressed, so the after-click state was not checked · **Viewports:** 1440×900, 500×900 · **Mode:** Review only · **Method:** see `../METHOD.md`

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | States exactly which address leaves which list ("This address leaves the list" + the email + "You won't get Copper Kettle's newsletter anymore"); the result after the click was not checked |
| H2 Match system / real world | 4 | "Stop emails from Copper Kettle?" / "One click is enough. You don't need to sign in." – plain and honest |
| H3 User control and freedom | 4 | "Keep getting emails" next to the action; "Changed your mind? You can sign up again on Copper Kettle's page." |
| H4 Consistency and standards | 3 | Store card with fascia, tint and kerb matches the Two Layers Rule; "Keep getting emails" is a link that opens the storefront but looks like a button (F4); store tag repeated on every product card of a one-store row (F6) |
| H5 Error prevention | 3 | Shows the exact address before acting; one click is right for unsubscribing |
| H6 Recognition rather than recall | 4 | Store name in its own face, store photo, products from the store |
| H7 Flexibility and efficiency | 3 | One click, no sign-in; no option to reduce frequency instead of leaving (fine for a demo) |
| H8 Aesthetic and minimalist design | 2 | ~290px awning with a display h1; a large store photo sets the card height, leaving ~100px empty between the message and the buttons; display-size "What changes, and what doesn't" over three tall cards (F1, F2, F5) |
| H9 Error recovery | 3 | Missing parameters show a clear "This unsubscribe link doesn't work" with "Nothing was changed" and what to do – but the site's own language switch sends users there (F3) |
| H10 Help and documentation | 4 | "What changes, and what doesn't": orders emails stay, other stores unaffected, how to re-subscribe |
| **Total** | **33/40 (83%)** | **Good** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | One h1, named regions, store photo has alt text, icons decorative; the email breaks mid-word at 1440 ("…example.co / m"); "Keep getting emails" is a link styled as a button (F4) |
| Performance | 4 | One photo plus four product photos; light page |
| Theming | 4 | Store layer (Copper Kettle fascia, tint, store face) on the card; platform layer for the rest |
| Responsive | 4 | At 500px the actions move above the photo and sit in the first screen; email fits on one line – better than desktop |
| Implementation integrity | 2 | EN/عربي links drop all query parameters and land on the broken-link page (F3); vendor description stays English on /ar |
| **Total** | **17/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the mobile layout is tight and right; on desktop the tall awning, the photo-driven card height (~100px empty in the action panel) and the large info cards spread a one-click task over 1.5 screens |
| R2 – photos on product and store cards | **Pass** – the store is shown with its photo, product cards use photos, icons only on three simple info cards · **Fail** on the broken-link state ("More fronts on the street" store rows, no photos) |

## Verdict
The best-judged page in this area: it says exactly what will happen, to which address, with no sign-in, and explains what doesn't change. The broken-link state is just as clear. Two things hold it back: the language switch breaks the link it is on, and on desktop the decorative photo and display-size headings make a one-click task feel bigger than it is.

## What works
- Honest framing: the question as the h1, the exact email shown, one marigold "Unsubscribe", one line "Keep getting emails".
- "What changes, and what doesn't" answers the three real worries (orders, other stores, changing your mind).
- The invalid-link page says "Nothing was changed" and gives two concrete next steps – textbook error recovery.
- Mobile puts the action first and the photo after it.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | R1, H8 | Store card (desktop) | The photo (~560px wide, ~420px tall) sets the card height; the action panel uses `justify-between`, so ~100px of empty space sits between the message and the buttons. | Shrink the photo to a supporting role: `lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]` with the photo `aspect-[4/3] max-h-72 object-cover`, panel `self-start` and `space-y-6` (no `justify-between`). |
| F2 | P3 | R1 | Awning | ~290px awning with a two-line display h1 for a one-click task. | Compact awning: `pt-8 pb-6`, h1 `text-3xl lg:text-5xl` so it fits one line. R1 wins over DESIGN.md's display size. |
| F3 | P1 | H9, Implementation | Language switch | EN/عربي link to `/en/unsubscribe` / `/ar/unsubscribe` with no parameters, so switching language shows "This unsubscribe link doesn't work". An Arabic speaker who opened an English email cannot switch. | Keep the query string: `` href={`${altPath}?${searchParams.toString()}`} `` using `useSearchParams()`; same fix as on search, stores and payment result. |
| F4 | P3 | H4, WCAG 4.1.2 | "Keep getting emails" | Styled as a full-width button but is a link to the storefront; users may expect it to confirm something. | Either make it a text link "Keep my subscription and visit Copper Kettle" (`text-[#2234c9] underline`), or a real `<button>` that shows "You're still subscribed" in place. |
| F5 | P3 | R1, H8 | "What changes, and what doesn't" | Display-size h2 and three ~150px cards (≈600px stacked on mobile) for three one-line facts. | `text-xl` h2; render as a compact list with small icons: `ul className="grid gap-3 sm:grid-cols-3"`, each `flex gap-3 items-start text-sm`. |
| F6 | P3 | Repeat issue | "On the shelf at Copper Kettle" | Every product card repeats the "Copper Kettle" store tag although the whole row is one store. | Add a `hideStoreTag` prop to `ProductCard` and pass it on single-store rows. |
| F7 | P3 | WCAG 1.4.10, H8 | Email (desktop) | The email wraps mid-word at 1440 ("…example.co" / "m") at display size. | `text-xl font-semibold [overflow-wrap:anywhere]`, and isolate it: `<bdi dir="ltr">{email}</bdi>`; optionally `<wbr />` after the `@`. |
| F8 | P3 | R2 | Broken-link state | "More fronts on the street" uses text-only store rows. | Reuse the photo store card (cover image + name + one line) or show 4 product cards. |

## Arabic / RTL
- Mirrors correctly: store name at the inline start of the fascia, "زُر المتجر" at the end, action panel on the left and photo on the right ✓.
- Lalezar h1 "هل تريد إيقاف رسائل Copper Kettle؟" with the Arabic question mark ✓; Readex Pro body ✓; no tracking ✓; prices with RLM and Western digits ✓; "اعرض كل المنتجات وعددها 14" ✓.
- Store description ("Wheel-thrown mugs, bowls and plates.") and the photo alt stay English – vendor content without an Arabic version; give vendors an Arabic field or label the English with `lang="en"`.
- The email also breaks mid-word here and sits right-aligned; wrap it in `<bdi dir="ltr">` (F7).
- "أبقِ الرسائل" is short but unclear; "أبقِ اشتراكي" says what it means.
- Language switch drops parameters here too (F3).

## Mobile (500px)
- Awning, store fascia, then the action panel with the email on one line and both buttons – all in the first screen ✓.
- The photo follows the actions; then the three info cards stack to ~600px (F5); products 2-up with photos ✓.
