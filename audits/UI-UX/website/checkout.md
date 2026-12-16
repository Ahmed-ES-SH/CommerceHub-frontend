# Checkout — `/{locale}/checkout/{store}`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/checkout/copper-kettle (and `/ar/checkout/copper-kettle`), with one demo item in the Copper Kettle bag (Ramen bowl). Looked at only: nothing typed, no card entered, nothing submitted · **Viewports:** 1440×900, 500×900 · **Mode:** Review only · **Method:** see `../METHOD.md`

Note: the page asks for sign-in before payment ("Sign in to continue"). I did not sign in, so the signed-in state, the Stripe step and any validation errors could not be checked.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Store-coloured summary with item, subtotal, shipping, tax (14%), total and a "free from $300" note; "What happens next" 1-2-3. The marigold action sits below the fold, so the next step is not visible on arrival (F2) |
| H2 Match system / real world | 4 | "Check out your Copper Kettle bag" + "Your other bags stay in your cart." explains one-bag-per-store checkout in plain words |
| H3 User control and freedom | 3 | "Back to cart" and "Edit cart" both present |
| H4 Consistency and standards | 3 | Two Layers done well (store summary, platform form); "Shipping address" and "What happens next" use display-size headings for small sections (F6) |
| H5 Error prevention | 2 | The address form is shown before sign-in; the action is a link to sign-in, so typed data is likely lost on the redirect (F1). Country select shows no visible value at 1440 (F7) |
| H6 Recognition rather than recall | 3 | Item photo, quantity × unit price, store name on the summary |
| H7 Flexibility and efficiency | 2 | No guest checkout, no saved address, no autofill hints confirmed (F1, F8) |
| H8 Aesthetic and minimalist design | 2 | ~310px awning, a ~200px drawn bag inside the summary, ~100px empty gap in the form column, two near-duplicate lines under the button (F3, F4, F5) |
| H9 Error recovery | n/a | No error reachable without submitting |
| H10 Help and documentation | 3 | "What happens next" steps and a tax explanation note under the totals |
| **Total** | **25/36 (69%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Every field has a visible label; optional fields say "(optional)"; the summary is a named `complementary` region; totals are a `dl` (term/definition). `autocomplete` tokens not verified; Coupon status region present but empty |
| Performance | 4 | Light page; SVG bag |
| Theming | 4 | Store layer on the summary (fascia, tint, bag, face), platform layer on the form – the Two Layers Rule |
| Responsive | 3 | At 500px a collapsible "1 item, $53.76" summary bar appears under the awning (good); the single-column form pushes the marigold action ~2 screens down (F2) |
| Implementation integrity | 3 | Matches DESIGN.md's bag checkout; sign-in gate placed after the form (F1) |
| **Total** | **17/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the form itself is dense and useful, but the tall awning, the drawn bag inside the summary and a ~100px gap under the phone field push the total and the action below the first screen |
| R2 – photos on product and store cards | **Pass** – the item row uses a product photo thumbnail; no store cards on the page |

## Verdict
A clear, honest checkout for one store's bag: the store-coloured summary, the 1-2-3 "What happens next" and the tax/shipping lines leave no surprises. The two problems are order and height. The user fills an address before learning they must sign in, and on a 900px screen the total and the only marigold action are below the fold because the awning and the drawn bag take the space.

## What works
- One bag, one store, one payment: the h1 and the lede "Your other bags stay in your cart." make the multi-store model clear at the most important moment.
- Full cost before payment: subtotal, shipping with the free-shipping threshold, tax (14%) with an explanation, total.
- "What happens next" names who does what (pay on Stripe's page → we confirm here → the store packs and ships).
- Mobile summary bar ("1 item, $53.76") that collapses the order – exactly the right pattern.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | H5, H7 | Address form vs "Sign in to continue" | Signed-out users see and can fill the whole shipping form, but the action is a link to sign-in. Typed data is likely lost on the round trip, and there is no guest path. | Show sign-in first for signed-out users: replace the form with a compact card "Sign in to check out" + marigold button + "Check out as guest" (email field), then render the form after. If the form stays, persist it: `useEffect(() => sessionStorage.setItem('checkout:'+store, JSON.stringify(values)))` and restore on return. |
| F2 | P1 | R1, H1, Market Light | Marigold action (desktop + mobile) | At 1440×900 the total and "Sign in to continue" are below the fold; at 500px the action is ~2 screens down. The one marigold action per region is the page's whole point. | Desktop: make the summary `lg:sticky lg:top-24 self-start` and drop the drawn bag (F3) so total + button sit in the first screen. Mobile: add a sticky bottom bar `fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t bg-white px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden` with "Total $53.76" and the marigold button (One Float: hide any other floating element on this page). |
| F3 | P2 | R1, H8 | Order summary | A ~200px drawn bag with the store name repeats the fascia just above it ("Copper Kettle · 1 item"). | Remove the drawn bag on checkout, or shrink it to a `size-12` mark beside the fascia title: `<div className="flex items-center gap-3"><BagMark className="size-12" />…</div>`. |
| F4 | P2 | R1 | Awning | ~310px awning with a two-line display h1 for a utility step. | Compact awning variant for checkout: `pt-6 pb-5`, 20px scallops, h1 at headline size (`text-3xl lg:text-4xl`) so it fits on one line. R1 wins over DESIGN.md's spacing here. |
| F5 | P3 | H8 | Under the button | Two near-duplicate lines ("You'll pay on Stripe's secure page, then come back here." / "You'll sign in first, then return to this checkout.") plus the demo note; "What happens next" already says step 1. | Keep one line under the button that changes with state: signed-out → "You'll sign in first, then pay on Stripe's secure page."; signed-in → "You'll pay on Stripe's secure page, then come back here." |
| F6 | P3 | H4, H8 | Section headings | "Shipping address" and "What happens next" use display size for small sections; ~100px empty gap between the phone field and "What happens next". | `<h2 className="text-xl font-semibold">`; section gap `space-y-8` (not 112px – R1 wins). Or move "What happens next" into the summary under the button as a compact `ol` (`text-sm`). |
| F7 | P2 | H5, H1 | Country select | At 1440 the Country select renders with no visible value although it has options (Egypt, UAE, Saudi Arabia, UK, US). Users may not notice it needs a choice. | Give it a default from locale/geo (`defaultValue="EG"`) or a visible placeholder option `<option value="" disabled>Choose a country</option>` with `required`; check text colour on the select (`text-[#1b1a3a]`). |
| F8 | P3 | H7, WCAG 1.3.5 | Address fields | `autocomplete` tokens could not be confirmed from the accessibility tree; without them browser/phone autofill is weak. | `autoComplete="name"`, `"address-line1"`, `"address-line2"`, `"address-level2"` (city), `"postal-code"`, `"address-level1"`, `"country"`, `"tel"`; `inputMode="tel"` on phone. |
| F9 | P3 | H7 | Coupon | Coupon field + Apply sits between the item and the totals at equal weight; most buyers have no code. | Collapse behind a text button "Have a coupon code?" (`<details>` or a toggle) that opens the field in place. |

## Arabic / RTL
- Mirrors correctly: form on the right, summary on the left; labels and fields right-aligned; City/Postal code pair mirrored ✓.
- Lalezar h1 "ادفع ثمن كيس Copper Kettle" with no tracking ✓; Readex Pro body ✓. Store name in the store's face on the summary ✓.
- Western digits with an RLM before prices ("34.00 US$") ✓; summary region name isolates the store name with FSI/PDI ✓ – the right bidi handling, better than on the storefront.
- Phone placeholder "+20 100 000 0000" (not seen in the screenshot): phone and postal code inputs should be `dir="ltr"` with `rtl:text-right` so the number does not reorder.
- The h1 wording differs from English ("Pay for the Copper Kettle bag" vs "Check out your … bag") – fine, but "ادفع" says pay while the next step is sign-in (F1).
- No overflow at 1440px.

## Mobile (500px)
- Collapsible summary bar "1 item, $53.76" under the awning ✓.
- Single-column form; City/Postal code stack. Coupon and totals follow the form; the marigold "Sign in to continue" is ~2 screens down (F2).
- "Shipping address" heading is small at this width – inconsistent with the display size on desktop (F6).
