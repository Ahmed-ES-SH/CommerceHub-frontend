# Order details (shopper) — `/{locale}/orders/{orderId}`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/orders/CH-000123 (and `/ar/orders/CH-000123`) · **Signed in as:** the site's demo shopper · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (shopper dashboard) · **Method:** see `../METHOD.md` · **Checked:** 2026-12-16

"Cancel and refund" was not pressed, because it would cancel a demo order. Its confirmation step is unverified.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 4 | Status chips, a four-step tracker and a dated history: the shopper always knows where the order is. |
| H2 Match system / real world | 3 | The tracker's first step is called "Not started", and "3 items" sits over 2 lines (F5, F7). |
| H3 User control and freedom | 3 | Back link, Visit store, and cancel while the store hasn't started. |
| H4 Consistency and standards | 3 | Same status words and store block as My orders and the cart. |
| H5 Error prevention | 2 | "Cancel and refund" sits at the bottom with no visible confirmation step (unverified, F2). |
| H6 Recognition rather than recall | 3 | Item photos, sizes and unit prices are all on the page. |
| H7 Flexibility and efficiency | 2 | No "Buy again", no receipt, no way to contact the store (F6). |
| H8 Aesthetic and minimalist design | 2 | Status is said three times, and the first screen holds only the canopy and the tracker (F1, F4). |
| H9 Error recovery | n/a | No error state was seen. |
| H10 Help and documentation | 3 | The cancel panel explains the rule and the refund amount. |
| **Total** | **25/36 (69%)** | **Acceptable** (just under Good) |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Good regions and headings ("Where your order is", "What you bought", "What you paid"). The tracker is a list; check that the current step has `aria-current="step"`. |
| Performance | 3 | Two item photos; light page. |
| Theming | 3 | The store block uses the store's colour and face. The canopy shows the store as a bag drawing with its name clipped (F3). |
| Responsive | 3 | The tracker turns vertical at 500px and takes about 560px before the items. |
| Implementation integrity | 3 | Clean; matches DESIGN.md. |
| **Total** | **15/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Fail** – canopy (380px) and tracker (290px) fill the first screen, and the address card is stretched with about 100px blank |
| R2 – photos on product and store cards | **Partial** – item photos ✓; the store is shown as a bag drawing, not its photo or logo |

## Verdict
The content is right and complete: tracker, what you bought, what you paid, where it ships and a history, all in plain words. The layout spends the first screen saying the status three ways, so the shopper scrolls to see what they bought and paid.

## What works
- "Where your order is" with a one-line explanation ("Copper Kettle has your order and hasn't started on it yet") is excellent plain language.
- "What you paid" breaks down subtotal, shipping and tax with the rate, and says when it was paid.
- The cancel panel says the rule and the exact refund before the button.
- History names who did each step (You, Stripe, CommerceHub) with times.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R1, H8 | First screen | At 1440×900 the canopy (about 380px) and the tracker (about 290px) fill the screen. Items and total start below the fold. | Shrink the canopy to the title row and one meta line (`py-8`, about 160px). Merge the tracker into it as a compact horizontal stepper (`h-14`, icons `size-8`), and drop the separate "Where your order is" card. Items and total then show on the first screen. |
| F2 | P1 | H5 | "Cancel and refund" | A refund-and-cancel action with no visible confirmation step (not pressed in this audit, so unverified). It sits at the very bottom, far from the status it depends on. | Open a confirm dialog: "Cancel order CH-000123? You get $113.04 back to the card you paid with." Buttons "Keep order" (default) and "Cancel and refund" (danger). Show the result inline and update the status chips. |
| F3 | P2 | R2, Theming | Canopy, right side | The store appears as a bag drawing with its name clipped ("Copper Kettl"). | Show the store's logo or photo (`next/image`, 96px, `rounded-2xl ring-4 ring-white`), with the bag only as a fallback, and let the name wrap or use `truncate` with a `title`. |
| F4 | P2 | H8 | Status chips, tracker and history | The same status is shown three times: chips in the canopy, the tracker and the history. | Keep the chips for Payment and Order only, and let the tracker carry Delivery. |
| F5 | P2 | H2 | Tracker's first step | "Not started" is a state, not a step. Shoppers read it as nothing happening. | Name the steps "Received · Processing · Shipped · Delivered" and keep the sentence under it for the current state. |
| F6 | P2 | H7 | Whole page | No "Buy again", no receipt or invoice download, no way to contact the store. | Add a row of secondary actions under the totals: "Buy again", "Download receipt (PDF)", "Message the store". |
| F7 | P2 | H2 | "What you bought · 3 items" | Two lines, three items. Same confusion as My orders F4. | "2 products · 3 items", or count lines only. |
| F8 | P2 | R1 | "Shipping to" | Each address part is on its own line with large spacing, and the card is stretched to the height of the history card: about 100px blank. | Two lines (`name` / `street, apt, city postcode, country`) with `leading-6`, and `items-start` on the grid so the cards keep their own height. |

## Arabic / RTL
- Mirrors correctly: back link, title, chips, tracker order (لم يبدأ on the right), store block and totals.
- Dates here are numeric ("12‏/12‏/2026، 3:12 م") but use month names on My orders. Pick one (cross-site issue 4).
- "Shipping to": the country is translated ("مصر") but the address lines stay English and left-aligned inside a right-aligned card. Keep the address in its own `dir="auto"` block aligned to the start, and either translate both country and city or neither.
- The cancel text puts the amount at the end ("…كاملًا: ‏113.04 US$.") correctly isolated ✓.

## Mobile (500px)
- The canopy bag drawing is hidden ✓, chips stack in three lines.
- The tracker turns vertical with four tall steps, about 560px before the items. Keep it horizontal with small icons and labels under them.
- Items, totals, address, history and cancel stack in a sensible order.

## Signed-out visit
- The route redirects to sign-in after a short loader, keeping `?next=`. The loader has no `<main>` landmark. Redirect in `middleware.ts`, and say on the sign-in page "Sign in to see order CH-000123" (see `../auth/sign-in.md`).
