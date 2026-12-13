# Brief 10: Admin dashboard frame and Alerts

Screens D1 and D7 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for one page, nothing more:**

1. Alerts, inside the admin dashboard frame

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Create a **new** Stitch project called "CommerceHub admin". Choose **web**, not mobile app.
2. Import `DESIGN.md`.
3. Attach one screenshot of your approved vendor Overview from brief 4. The admin pages use the same style of panels, table and badges.

Every later admin page (briefs 11 to 14) reuses this frame, so get it right before you continue.

## Prompt: Alerts, inside the admin dashboard frame

```text
Design the admin dashboard for CommerceHub, a marketplace of many small independent stores. This is the Alerts page. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Use the same style of frame, panels, table and badges as the attached screenshot of the seller's dashboard.

GOAL
Sara runs the platform. She sees which payments need a person, starting with a customer who is still owed money, and closes each alert.

LOOK: RICH AND FULL
- A calm, busy control room: solid panels, very big numbers, a real photo and colored store tiles. Never a bare table on a grey background.
- The photo is realistic, well lit and fills its frame.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and big numbers use Anybody, extra wide and heavy.

FRAME, the same on every admin page
- Top bar: 64px, #1a2aa8, white text. CommerceHub logo, then "Admin" in a white outlined pill. At the end: "View site", EN / عربي, "Demo admin".
- Demo strip under it, full width, 44px, #dfe3ff with an info icon: "Demo mode: you can explore all actions but not execute them."
- Side navigation: 240px, full height, solid #1b1a3a. Line icons with #e4e5f2 labels: Overview, Stores, Orders, Alerts, Payouts, Categories, Featured products, Users. "Alerts" is the current item: #2a2852 fill, white text, #ffc531 icon, and the number 5 in a small white circle.

STORE TILE: a 44px square with 8px corners in the store's color, with its initials. Northwind Knits NK, white on #0f766e. Salt Lane Tea ST, #1c3b22 on #c9e4ca. Byte Bazaar BB, white on #7c3aed. Paper & Pine PP, white on #2e3a59. Moss & Mortar MM, #4a1b28 on #f4b6c2.

PAGE, from top to bottom
1. Title "Alerts", with "Payments that need a person to look at them" under it.
2. Two panels in one row:
   - Left, two thirds wide, solid #1b1a3a with white text, "Most urgent": a 160px photo of a folded moss green wool hoodie. Beside it, a white warning icon in a #b42318 circle, "$87.96" as the largest number on the page, and "Adam Reed is still owed this money". Text: "The refund for order CH-000119 didn't go through." The Northwind Knits tile and name, and "Since Dec 12, 9:40 AM". A #ffc531 pill "Open order" and a white outlined pill "Mark as resolved".
   - Right, one third wide, solid #dfe3ff, "Open alerts": a very large "5". Below, four rows with an icon, a label and a bold number: "Refund failed" 1. "Late payment refunded" 2. "Wrong amount refunded" 1. "Payment message failed" 1.
3. One large white panel:
   - Two pills: "Open 5" (selected, #1b1a3a fill) and "Resolved 12". At the end: "Newest first".
   - Five 104px rows with thin lines between them. Each has the alert's icon in a 56px circle, the type in large bold text with one line under it, the store tile and name, the order number as a #2234c9 link, the date, and two outlined pills: "Open order" and "Resolve". Only the first circle is #b42318 with a white icon. The others are #eef0f5 with a #1b1a3a icon.
     - Refund failed (warning icon). "Adam Reed is still owed $87.96." Northwind Knits. CH-000119. Dec 12, 9:40 AM
     - Late payment refunded (clock icon). "$58.32 arrived 4 minutes after the order expired. It was sent back." Salt Lane Tea. CH-000121. Dec 11, 6:22 PM
     - Wrong amount refunded (unequal sign icon). "The customer paid $72.26 for an order of $82.26. It was sent back." Byte Bazaar. CH-000118. Dec 10, 11:05 AM
     - Payment message failed (broken link icon). "A message from Stripe couldn't be processed after several tries." "No order linked", and only the "Resolve" pill. Dec 9, 3:48 AM
     - Late payment refunded (clock icon). "$53.76 arrived 11 minutes after the order expired. It was sent back." Paper & Pine. CH-000114. Dec 8, 2:15 PM
4. "Resolved lately", full-width panel with the link "See all 12". Three equal #eef0f5 boxes, each with a check icon, the type in bold, the store tile, a note and who closed it:
   - Late payment refunded, Moss & Mortar, CH-000102. "Checked in Stripe." Sara Nabil, Dec 8
   - Refund failed, Byte Bazaar, CH-000096. "Sent the refund again in Stripe, and it arrived." Sara Nabil, Dec 6
   - Payment message failed, no order linked. "An old test message." Sara Nabil, Dec 5

DO NOT ADD
Charts, trend arrows, a "Retry refund" button, checkboxes, bulk actions, a bell, assigned people, card numbers, technical codes, green, yellow or blue badges, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a white panel that fills the full width, make the numbers, photo and store tiles about 30% larger, and keep 24px between panels.` |
| The frame looks different from the seller's dashboard | `Use the same top bar, dark side navigation and panels as in the attached screenshot. Only the menu items, the "Admin" pill and the demo strip are different.` |
| Panels end at different heights | `Make the panels in each row end at the same height by enlarging the numbers and photo and spacing the content evenly. Do not leave blank space at the bottom.` |
| Every alert is red | `Only "Refund failed" uses #b42318. The other alerts have a #1b1a3a icon on an #eef0f5 circle.` |
| Store colors spread across the rows | `Use store colors only inside the small store tiles. Rows are white.` |
| Buttons look disabled because of demo mode | `Show all buttons in their normal, active style. Demo mode is only explained in the strip at the top.` |
| A retry button appears | `Remove "Retry refund". Each alert has only "Open order" and "Resolve".` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The page looks full: solid panels, big numbers, the photo and store tiles, with no large blank spaces
- [ ] Eight navigation items, with "Alerts" current and its number clear
- [ ] The demo strip is visible, and the buttons still look active
- [ ] The failed refund stands out first
- [ ] Each alert type has its own icon and words, not only a color
- [ ] The alert without an order says so, and has no "Open order" button
- [ ] The number of open alerts is 5 in the navigation, the panel and the list

## Save the result

Export the HTML to:

- `screens/admin_dashboard_screens/alerts/code.html`
