# Brief 13: Admin payouts and Users

Screens D8 and D9 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for two pages, nothing more:**

1. Payouts
2. Users

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub admin" Stitch project, with `DESIGN.md` already imported.
2. Approve the Alerts page from brief 10 first. These prompts reuse its frame, panels, table and store tiles.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Payouts

```text
Design the Payouts page of the CommerceHub admin dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, demo strip, side navigation, panels, table and 44px store tiles from the approved Alerts page in this project. "Payouts" is the current item in the navigation. "Alerts" keeps its number 5.

GOAL
Sara paid Copper Kettle by bank transfer. She writes that payment down here, so the store's balance goes down. This page sends no money.

LOOK: RICH AND FULL
- A calm, busy accounts office: solid panels, very big numbers, colored store tiles. Never a bare form or table on a grey background.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and big numbers use Anybody, extra wide and heavy. Amounts line up in columns.
- Fields are white, 48px tall, with 10px corners, a 1.5px #5a5878 border and a bold label above.

STORE TILES: Copper Kettle CK, white on #c8461e. Northwind Knits NK, white on #0f766e. Moss & Mortar MM, #4a1b28 on #f4b6c2. Salt Lane Tea ST, #1c3b22 on #c9e4ca. Rusty Spoke RS, white on #c8461e. Paper & Pine PP, white on #2e3a59. Byte Bazaar BB, white on #7c3aed.

PAGE, from top to bottom
1. Title "Payouts", with "Money you paid to stores outside CommerceHub" under it.
2. Full-width strip, solid #dfe3ff, 16px corners, large info icon: "This page doesn't send money." in large bold text, then "Pay the store first, for example by bank transfer. Then record the payment here."
3. Two panels in one row:
   - Left, two thirds wide, white, "Record a payout", in two halves:
     - Fields, filled in: "Store" dropdown: CK tile, "Copper Kettle". "Amount": "$1,000.00", with "Up to $1,284.60" under it. "Reference (optional)": "TR-2042". "Note for the store (optional)", two lines: "Bank transfer on Dec 12. The rest goes out next week."
     - A solid #eef0f5 box, like a receipt, with a 72px CK tile: "Available now" $1,284.60. "This payout" −$1,000.00. A 2px line. "Left after it" $284.60 in very large type. At the bottom, a full-width #ffc531 pill "Record payout".
   - Right, one third wide, solid #1b1a3a with white text, "Ready to pay out": "$3,232.15" as the largest number on the page, and "5 stores have money available". Below a thin line, two rows with icons: "Still on hold" $1,497.10 (clock), "Paid out so far" $2,517.50 (bank).
4. "Store balances", large white panel. Header on a #eef0f5 strip: Store, Available, Pending, Paid out, Last payout, and an actions column. Rows are 76px, with the store tile and bold name. "Available" is large and bold.
   - Copper Kettle. $1,284.60. $533.10. $1,012.25. Dec 1. #eef0f5 row, text "In the form above"
   - Northwind Knits. $962.40. $418.75. $611.30. Dec 1. Pill "Record payout"
   - Moss & Mortar. $540.15. $88.65. $188.40. Nov 24. Pill "Record payout"
   - Salt Lane Tea. $318.20. $146.90. $204.75. Dec 1. Pill "Record payout"
   - Rusty Spoke, with a small white "Suspended" badge. $126.80. $0.00. $0.00. "None yet". Pill "Record payout"
   - Paper & Pine. $0.00. $97.30. $158.60. Nov 24. No pill, text "Nothing to pay out"
   - Byte Bazaar. −$64.10 in #b42318. $212.40. $342.20. Nov 24. No pill, text "Owes $64.10, can't be paid"
   The pills are outlined in #1b1a3a.
5. "Recorded payouts", large white panel. At the end of its title row: a "Store" dropdown, "All stores". Columns: Date, Store (with tile), Reference, Note, Recorded by, Amount (bold). Rows are 64px. Sara Nabil recorded all of them.
   - Dec 1. Copper Kettle. TR-2041. "Second payout". $526.15
   - Dec 1. Northwind Knits. TR-2040. "First payout". $611.30
   - Dec 1. Salt Lane Tea. TR-2039. "First payout". $204.75
   - Nov 24. Moss & Mortar. TR-2038. "First payout". $188.40
   - Nov 24. Byte Bazaar. TR-2037. "First payout". $342.20
   - Nov 24. Copper Kettle. TR-2036. "First payout". $486.10
   - Nov 24. Paper & Pine. TR-2035. "No note". $158.60
   - Footer: "7 payouts, $2,517.50 in total"

DO NOT ADD
"Send money" or "Pay now", bank or card details, edit or delete, payout requests, charts, export, checkboxes, a second marigold button, green amounts, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Users

```text
Design the Users page of the CommerceHub admin dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, demo strip, side navigation, panels, table and store tiles from the approved Alerts page in this project. "Users" is the current item in the navigation. "Alerts" keeps its number 5.

GOAL
Sara finds a person by name or email, and sees what they can do and which store they own. She can only read this page.

LOOK: RICH AND FULL
- A calm, busy front desk: solid panels, very big numbers, a colorful wall of store tiles. Never a bare table on a grey background.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and big numbers use Anybody, extra wide and heavy.

STORE TILE: a square with 8px corners in the store's color, with its initials. Store colors appear only inside these tiles.

PAGE, from top to bottom
1. Title "Users", with "Everyone with a CommerceHub account" under it.
2. Two panels in one row:
   - Left, one third wide, solid #1b1a3a with white text: "86" as the largest number on the page, then "people, and all of them can shop". A thin line. Two rows, each with a large icon and a very large number: "12" "own a store" (shop icon). "2" "are admins" (key icon), with "Sara Nabil and Demo admin" under it.
   - Right, two thirds wide, solid #dfe3ff, "Who owns which store": twelve white boxes in a grid, 3 columns and 4 rows, filling the panel. Each has a 52px store tile, the store's name in bold and the owner under it:
     - CK, white on #c8461e, Copper Kettle, Karim Mansour
     - NK, white on #0f766e, Northwind Knits, Ingrid Olsen
     - ST, #1c3b22 on #c9e4ca, Salt Lane Tea, Yusuf Rahman
     - PP, white on #2e3a59, Paper & Pine, Clara Weiss
     - BB, white on #7c3aed, Byte Bazaar, Dev Patel
     - MM, #4a1b28 on #f4b6c2, Moss & Mortar, Leila Haddad
     - RS, white on #c8461e, Rusty Spoke, Tom Becker
     - LL, white on #2e3a59, Little Lantern, Amal Saleh
     - LO, white on #0f766e, Loom & Ladder, Mateo Reyes
     - PA, #4a1b28 on #f4b6c2, Petal and Pumice, Nadia Farid
     - CO, #1c3b22 on #c9e4ca, Corner Kiln, Hana Sato
     - BO, white on #7c3aed, Bolt & Button, Ivan Petrov
3. One large white panel with the search and the table:
   - A wide search field, 52px tall, with a search icon and "Search by name or email", then an outlined pill "Search". At the end of the row: "86 users" in large type, with "Newest first" under it.
   - Table header on a #eef0f5 strip: Name, Email, Roles, Store, Joined.
   - Rows are 76px tall. "Name" has a 48px #dfe3ff circle with the person's initials, then the name in large bold text. "Store" has a 44px store tile and the name as a #2234c9 link.
   - Nadia Farid. nadia.farid@example.com. Shopper, Seller. Petal and Pumice. Dec 12, 2026
   - Omar Khaled. omar.khaled@example.com. Shopper. No store. Dec 12, 2026
   - Lina Farouk. lina.farouk@example.com. Shopper. No store. Dec 11, 2026
   - Rami Aziz. rami.aziz@example.com. Shopper. No store. Dec 11, 2026
   - Julia Stone. julia.stone@example.com. Shopper. No store. Dec 10, 2026
   - Amal Saleh. amal.saleh@example.com. Shopper, Seller. Little Lantern. Dec 10, 2026
   - Sam Carter. sam.carter@example.com. Shopper. No store. Dec 9, 2026
   - Theo Grant. theo.grant@example.com. Shopper. No store. Dec 8, 2026
   - Mateo Reyes. mateo.reyes@example.com. Shopper, Seller. Loom & Ladder. Dec 8, 2026
   - Nour Adel. nour.adel@example.com. Shopper. No store. Dec 7, 2026
   - "No store" is plain #5a5878 text.
   - Panel footer: "Showing 1 to 10 of 86", "Previous" (disabled) and "Next" as outlined pills

ROLE BADGES
White pills with a 1.5px #1b1a3a outline and an icon: Shopper (bag), Seller (shop). Each role is its own badge, side by side.

DO NOT ADD
Edit, delete, block or invite buttons, role switches, an actions column, checkboxes, filters, charts, photos of people, phone numbers, last sign-in, order counts, any marigold button, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a white panel that fills the full width, make the numbers and store tiles about 30% larger, and keep 24px between panels.` |
| Panels end at different heights | `Make the panels in each row end at the same height by enlarging the numbers and tiles and spacing the content evenly. Do not leave blank space at the bottom.` |
| The page seems to send money (Payouts) | `This page only records a payment made elsewhere. Keep the strip "This page doesn't send money." clearly visible, name the button "Record payout", and remove bank and card details.` |
| Byte Bazaar or Paper & Pine has a button (Payouts) | `Remove the "Record payout" pill from Byte Bazaar and Paper & Pine. Show the text "Owes $64.10, can't be paid" and "Nothing to pay out" instead.` |
| The numbers changed (Payouts) | `Use exactly these amounts: ready to pay out $3,232.15, still on hold $1,497.10, paid out so far $2,517.50, left after the payout $284.60.` |
| Store colors spread across the rows | `Use store colors only inside the small store tiles. Rows are white.` |
| Edit or delete buttons appear (Users) | `Remove all buttons from the table rows. This page is read-only. Keep only "Search", "Previous" and "Next".` |
| Faces appear instead of initials (Users) | `Replace the photos of people with #dfe3ff circles that show their initials.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The pages look full: solid panels, big numbers and colored store tiles, with no large blank spaces
- [ ] The frame, demo strip and store tiles match the approved Alerts page
- [ ] "This page doesn't send money." is easy to see on Payouts
- [ ] The form shows $1,284.60, minus $1,000.00, leaves $284.60
- [ ] Byte Bazaar and Paper & Pine have a reason instead of a button
- [ ] Payouts has one marigold button, "Record payout". Users has none
- [ ] Users has no button that changes a person
- [ ] Every role is a badge with an icon and a word

## Save the results

Export the HTML to:

- `screens/admin_dashboard_screens/payouts/code.html`
- `screens/admin_dashboard_screens/users/code.html`
