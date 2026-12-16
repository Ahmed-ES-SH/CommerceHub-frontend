# Order details (seller) — `/{locale}/vendor/orders/{number}`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/orders/CH-000123 (and `/ar/vendor/orders/CH-000123`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (record + actions) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: "Start processing", "Copy address" and "Cancel and refund" were not pressed. Sample customer details are not repeated here.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 4 | Three status pills under the title, a delivery stepper with the current step named, a dated history and when the money becomes available |
| H2 Match system / real world | 3 | "Items to pack", "Ship to", "You earn", "Can't send this order?" are a seller's words |
| H3 User control and freedom | 3 | Cancel and refund is offered, with its consequence; Back to orders; confirmation step not verified |
| H4 Consistency and standards | 2 | "Back to orders" is a cobalt text link here but a pill on product pages; product names in the wide display face (DESIGN.md gives them the title style); "Your share" in marigold text (F3, F4) |
| H5 Error prevention | 3 | "Delivery only moves forward. Once you start processing, the order can't be cancelled." sits under the action; cancel lives in its own block at the bottom in Error Brick |
| H6 Recognition rather than recall | 3 | Photo, quantity, options and SKU for every item; full address beside it |
| H7 Flexibility and efficiency | 2 | "Copy address" is a good accelerator, but there's no packing slip / print, no tracking number field, no previous/next order (F5) |
| H8 Aesthetic and minimalist design | 2 | "Customer paid" and "You earn" have a ~170px empty band at the top (F1); timeline entries are cards inside a card |
| H10 Help and documentation | 3 | Every irreversible step explains itself in one line |
| H9 | n/a | No error state seen |
| **Total** | **25/36 (69%)** | **Acceptable** (close to Good) |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Labelled regions, stepper is a labelled list with "(Current step)" in text, `<time>` elements, history list labelled "newest first" ✓; marigold "Start processing" focus ring not checked |
| Performance | 3 | Two thumbnails; quick |
| Theming | 3 | Platform layer only; marigold used as text for "Your share" and a floating action on phones drift from Market Light / One Float (F4, F6) |
| Responsive | 3 | Stacks well; stepper turns vertical; floating "Start processing" covers content on phones (F6) |
| Implementation integrity | 3 | Arithmetic and copy are careful; the equal-height row causes the empty bands (F1) |
| **Total** | **15/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Fail** on desktop – "Customer paid" and "You earn" are stretched to the height of "What happened" with their content pushed to the bottom, leaving ~170px of empty card at the top of each. Pass at 500px |
| R2 – photos on product and store cards | **Pass** – every item to pack shows its product photo; icons only for steps, history events and the map pin |

## Verdict
The best-designed seller page in this run for the task itself: it answers "what do I pack, where does it go, what do I do next, and what do I earn" on one screen, and it warns before the one irreversible step. It reads as CommerceHub (Anybody headings, Night Ink earnings panel, one marigold action). What lets it down is layout: two money cards with a large empty top, plus small style drifts between seller pages.

## What works
- One marigold action, "Start processing", beside the stepper, with the irreversibility stated right under it (Market Light ✓, H5 ✓).
- "You earn" spells out the fee ("5% of $86.00"), the share and the release date: a seller can trust the number.
- "Can't send this order?" puts cancel-and-refund in its own quiet block at the bottom, saying exactly what the customer gets back and that stock returns.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R1, H8 | "Customer paid" and "You earn" cards | The three cards in the row share the height of "What happened"; the two money cards align their content to the bottom (`justify-end` or `mt-auto`), leaving ~170px of empty card under each heading. | Drop the bottom alignment: `flex flex-col` without `mt-auto`, and the row `grid lg:grid-cols-3 items-start`. Better: put "Customer paid" and "You earn" side by side in one card (`grid grid-cols-2 divide-x divide-kerb-line rtl:divide-x-reverse`) and move "What happened" under "Ship to" in the end column. |
| F2 | P2 | R1, H8 | Delivery panel | A 200px Awning Mist panel holds a four-step stepper with 60px icon circles; the steps have no dates. | Compact stepper: `flex items-center gap-2`, 32px circles joined by a 2px line (`h-0.5 flex-1 bg-kerb-line`, done steps `bg-night-ink`), each step with its date under it when reached. Keep "Start processing" at the end. ~110px. Use a white or pavement ground; Awning Mist belongs to the awning. |
| F3 | P2 | H4, DESIGN.md (Title type) | "Items to pack" product names, "Back to orders" | Product names are set in Anybody wide (the headline face); DESIGN.md gives product names the Title style (Familjen Grotesk 600). "Back to orders" is a cobalt text link while "Back to products" on product pages is a pill. | Product names: `font-sans text-[1.05rem] font-semibold`. Keep the big "2 ×" quantity (useful when packing). Use one `BackLink` component for every seller detail page (text link style: `inline-flex items-center gap-2 text-awning-cobalt font-semibold`, icon `rtl:rotate-180`). |
| F4 | P3 | Market Light | "Your share $108.74" | Marigold is set as text colour for the share on Night Ink. DESIGN.md keeps marigold for the next action, focus and counts; here it competes with "Start processing" for "the marigold thing". | Set the share in white `font-display text-3xl`, and mark it with a 3px marigold rule before it if emphasis is wanted (`border-s-4 border-marigold ps-3`). |
| F5 | P2 | H7 | Order actions | A seller packing an order needs a packing slip and, when shipping, a carrier and tracking number; none is visible before "Start processing". There's no previous/next order to work through a queue. | Add "Print packing slip" as a line button in the Items card header (`window.print()` with a `print:` stylesheet), show a "Tracking number" field when moving to Shipped, and Previous / Next order links beside "Back to orders". |
| F6 | P2 | One Float, WCAG 2.4.11 | "Start processing" at 500px | On phones the action floats over the content as a pill with no bar behind it, covering items as you scroll, and it stays on screen next to "Cancel and refund" at the bottom. | Use a sticky bar instead: `sticky bottom-0 bg-white border-t border-kerb-line px-4 py-3` containing the button, and add `pb-24` to `<main>` so the last block isn't hidden. Hide the bar once the stepper's own button is in view (IntersectionObserver). |
| F7 | P3 | H8 | "What happened" | Each event is a bordered card inside the card (cards in cards). | Render as a simple list with a 2px Kerb Line start rule: `ol className="border-s-2 border-kerb-line ps-4 space-y-4"`, event title + time on one line, actor under it in `text-sm text-dusk-ink`. |
| F8 | P3 | R1 | Page header | Display-size "Order CH-000123" (~64px). | See `overview.md` F1. |

## Arabic / RTL
- Mirrors correctly: side nav right, back arrow points right, status pills at the inline end, stepper runs right to left with "لم يبدأ" first, "ابدأ التجهيز" at the end, address block and cards swap ✓. Prices in the cards read "113.04 US$" ✓; plural "3 قطع" ✓.
- **Negative amount:** the platform fee shows as "4.30 US$−" (minus at the far end). Wrap signed amounts in `<bdi dir="ltr">` inside the shared `Money` component so it reads "−4.30 US$".
- **SKU line scrambles:** "350 ml · SKU CPK-301-1" displays as "CPK-301-1 SKU · 350 ml". Wrap each fact in `<bdi>` or render them as separate `<span>`s in a `flex gap-2` row.
- **Date format differs by page:** here Arabic dates are numeric ("2026/12/12، 3:12 م") while the order list shows "12 ديسمبر" and English shows "Dec 12, 2026". Use the same `dateStyle: "medium"` with `numberingSystem: "latn"` in both locales.
- The "(%14)" tax label is acceptable in Arabic.

## Mobile (500px)
- Title, three status pills (wrap to two lines), then the stepper as a vertical list (~330px with the note) ✓.
- Items, Ship to, Customer paid, You earn, What happened and the cancel block stack in that order; money cards have no empty band at this width ✓.
- Floating "Start processing" covers content (F6).
