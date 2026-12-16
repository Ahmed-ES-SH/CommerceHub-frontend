# Subscribers — `/{locale}/vendor/subscribers`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/subscribers (and `/ar/vendor/subscribers`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (list + help) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: the page opened without sign-in on sample data (37 subscribers). "Export CSV" was not pressed; the sign-up form in the preview was not used. Sample email addresses are not repeated here.

Shared shell issues (top bar, 64px display title, logo on phones): see `overview.md`.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Count, latest sign-up date, "Showing 1 to 10 of 37"; the export has a status region |
| H2 Match system / real world | 4 | Honest and plain: "CommerceHub collects the emails for you, but doesn't send newsletters." |
| H3 User control and freedom | 2 | No way to remove a person from the list (e.g. on request) or to see who unsubscribed (F4) |
| H4 Consistency and standards | 3 | Same table and pagination pattern as other seller lists; Next-only paging again |
| H5 Error prevention | n/a | No destructive action on the page |
| H6 Recognition rather than recall | 3 | Preview of the actual sign-up section with an "Edit this section" link; sample of the CSV columns |
| H7 Flexibility and efficiency | 2 | No search, no date filter, no page size, Next only, export can't be limited to new sign-ups (F5) |
| H8 Aesthetic and minimalist design | 2 | A ~275px card for one number, a ~275px steps panel, a decorative envelope on every row and a ~160px gap above pagination (F1–F3, F6) |
| H9 Error recovery | n/a | No error state seen |
| H10 Help and documentation | 4 | Three-step "Write to them with your own email tool", "What's in the file", "Where shoppers sign up" |
| **Total** | **23/32 (72%)** | **Good** (72%, just over the line) |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 2 | Table with `rowheader` emails and `<time>` ✓, but the sign-up preview is `role="img"` while it still contains a real text box, button and checkbox (F7); the row envelopes are exposed as unnamed images |
| Performance | 4 | Text only; fast |
| Theming | 3 | Platform layer, one marigold "Export CSV" ✓, numbered circles used for a true sequence ✓, preview in the store's colour and face (allowed) ✓; Awning Mist used as a panel fill outside the awning (F2) |
| Responsive | 2 | At 500px the first email appears ~1,050px down (F10) |
| Implementation integrity | 3 | The preview's email field is squashed to ~22px inside a 44px row (F8) |
| **Total** | **14/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** on desktop: the count card (one number, ~275px) and the steps panel take the first ~300px; the list card stretches to the right column and leaves ~160px empty above "Showing 1 to 10 of 37". **Fail** at 500px: count card, Export button and the steps panel come before the list |
| R2 – photos on product and store cards | **Partial** – no product or store cards here, and the store preview correctly uses the store's own colour and face; but every row repeats the same envelope icon in a circle, a decoration rather than an icon for a simple item |

## Verdict
A small, honest page that explains a limitation well (CommerceHub doesn't send newsletters) and shows the seller exactly where people sign up and what the export contains. It spends too much space on decoration (big count card, envelope on every row) and gives the seller no control over the list itself: no search, no removal, no view of unsubscribes.

## What works
- The one-line truth up front: CommerceHub collects, the seller sends, with three numbered steps. Numbers are used for a true sequence, as DESIGN.md allows.
- "Where shoppers sign up" shows the real sign-up section in the store's colour and face, with "Edit this section" deep-linking to that section in the page builder.
- "What's in the file" shows the CSV's three columns and states that unsubscribed people are left out.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | R1, H8 | "37 subscribers" card | A ~275px Night Ink card with a large envelope icon holds one number and a date. | Put the count in the page header: subtitle "37 people asked for news from Copper Kettle. Latest sign-up Dec 11." (`text-dusk-ink`), with the number in `font-display tabular-nums`. Or a compact strip `flex items-baseline gap-3 rounded-full bg-white px-5 h-12`. Saves ~250px. |
| F2 | P2 | R1, Two Layers (Awning Mist) | "Write to them with your own email tool" | ~275px Awning Mist panel shown on every visit; the seller needs it once. Awning Mist is reserved for the awning. | Keep the first sentence as a one-line note under the title; put the three steps in `<details className="rounded-[14px] bg-white"><summary>How to send a newsletter</summary>…</details>`, open by default only while the seller has never exported. White ground, steps unchanged. |
| F3 | P2 | R2, H8 | Email column | Every row starts with the same envelope icon in an Awning Mist circle (36px). It carries no information and adds width and visual noise. | Drop the icon (`<td>` with just the email), or replace it with something useful: where the person signed up ("Store page", "Checkout") as a small text tag. |
| F4 | P2 | H3, privacy | Table | No row action: the seller can't remove someone who asks by email, and unsubscribed people are invisible (the count can't be reconciled). | Add a "…" `RowMenu` with "Remove from list" (confirm dialog), and two filter pill links, "Subscribed 37" and "Unsubscribed {n}" (`?status=unsubscribed`). |
| F5 | P2 | H7 | Table and pagination | No search, no "signed up since" filter, 10 rows per page with Next only. The export can't be limited to new sign-ups since the last export. | Search field in the "Your list" heading row (`flex justify-between gap-4`); pagination with Previous, page numbers and "Rows: 25/50"; an export option "Only since last export ({n} people)" as a second line button next to "Export CSV". |
| F6 | P2 | R1 | "Your list" card | The card stretches to the height of the right column, leaving ~160px empty between the last row and "Showing 1 to 10 of 37". | `items-start` on the two-column grid, and keep pagination directly after the table (`mt-4`, no `mt-auto`). With 25 rows per page (F5) the column fills naturally. |
| F7 | P2 | WCAG 4.1.2, 2.4.3 | "Where shoppers sign up" preview | The preview is labelled as an image but contains a working text box, "Sign me up" button and checkbox; keyboard and screen-reader users can land in a form that does nothing. | Add `inert` to the preview container (`<div inert aria-hidden="true">`) and give the region one text alternative (`<p className="sr-only">Preview of your newsletter section: …</p>`). |
| F8 | P3 | Implementation | Preview email field | The email field renders ~22px tall with the placeholder touching the border, next to a 44px button; it looks broken in the seller's own preview. | Give the storefront newsletter input `h-11 px-4` (the preview should render the storefront component unchanged); check the scale transform isn't applied to the input only. |
| F9 | P3 | H8 | "What's in the file" | Two sample rows with truncated emails repeat data already in the list. | Replace the mini table with a definition list of the three columns (`dl` with `grid grid-cols-[auto_1fr] gap-x-4`), as the phone layout already does with one sentence. |
| F10 | P1 | R1, Responsive | 500px layout | Title, ~230px count card, full-width Export, ~320px steps panel, then the list: the first email is ~1,050px down. | With F1 and F2 the list starts under the title and the Export pill (`h-11`), ~300px down. |

## Arabic / RTL
- Mirrors correctly: side nav on the right, Export at the inline end, count card and steps swap, step 1 on the right, table starts with the email at the right, emails stay LTR ✓. "37 مشتركًا" uses the right plural ✓. Western digits ✓, Readex Pro, no tracking ✓.
- **Vendor copy inherits RTL in the preview:** the English section title and description ("Hear about the next firing…") are right-aligned, and the English "Sign me up" button sits under an Arabic label. Add `dir="auto"` to vendor text nodes so English content keeps left alignment; the platform's own labels (email field label, consent line) can stay Arabic.
- "What's in the file" header "رابط إلغاء الاشتراك" wraps to two lines; fine at this size.

## Mobile (500px)
- List rows become email + date stacked ✓; "What's in the file" becomes one sentence ✓ (better than desktop).
- First email ~1,050px down (F10).
- Not verified at 390px.
