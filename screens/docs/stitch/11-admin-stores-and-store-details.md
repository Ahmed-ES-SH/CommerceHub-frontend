# Brief 11: Admin stores and Store details

Screens D2 and D3 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for two pages, nothing more:**

1. Stores, with the review queue
2. Store details and review

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub admin" Stitch project, with `DESIGN.md` already imported.
2. Approve the Alerts page from brief 10 first. These prompts reuse its frame, panels, store tiles and table.
3. Attach one screenshot to each prompt: the shopfront with its shutter from your approved Create store page (brief 8).

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Stores

```text
Design the Stores page of the CommerceHub admin dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, demo strip, side navigation, panels and store tiles from the approved Alerts page in this project. "Stores" is the current item in the navigation. The attached screenshot shows how a shopfront and its shutter look.

GOAL
Sara reviews the stores that wait to open, oldest first, and finds any other store.

LOOK: RICH AND FULL
- A calm, busy control room with three colorful shopfronts on top. It must never look like a bare table on a grey background.
- Every photo is realistic, well lit and fills its frame. No grey boxes or placeholder icons.
- White panels with 16px corners, a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Cards in a row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and big numbers use Anybody, extra wide and heavy.

PAGE, from top to bottom
1. Title "Stores", with "Every store on the street, and the ones waiting to open" under it.
2. "Waiting for review", full-width solid #1b1a3a panel with white text. A very large "3" before the title, and "Oldest first" at the end. Inside, three equal white cards side by side. Each card:
   - A shopfront that fills the card's width, 200px tall: a name band in the store's color with its name in its own typeface, then a window in the store's tint with two photos of its goods. A slatted shutter in a darker shade is rolled one third down and says "Opening soon". It stands on a 12px #1b1a3a bar.
   - Under it: the name in large bold text, the description, the owner with a person icon, the date with a clock icon, a small outlined label, and a full-width pill "Review store"
   - Card 1: Little Lantern, white Fredoka on #2e3a59, window #e0e4ef, beeswax candles and a small lantern. "Hand-rolled beeswax candles and small tin lanterns." Amal Saleh. Sent Dec 10, 9:05 AM. Label "First time". Its pill is #ffc531.
   - Card 2: Loom & Ladder, white Young Serif on #0f766e, window #d5ece8, a woven basket and a rolled wool rug. "Hand-woven seagrass baskets and flat-weave wool rugs, made in small batches." Mateo Reyes. Sent again Dec 11, 4:30 PM. Label "Sent again after a rejection", with a turning arrow icon. Outlined pill.
   - Card 3: Petal and Pumice, #4a1b28 Young Serif on #f4b6c2, window #fbe4e9, soap bars. "Small-batch soaps with rosewater, clay and oats, cut and cured by hand." Nadia Farid. Sent Dec 12, 10:20 AM. Label "First time". Outlined pill.
3. "All stores", one large white panel:
   - First row: a 400px wide, 48px tall search field with a search icon, "Search by store, web address or owner". At the end, five pills: "All 12" (selected, #1b1a3a fill, white text), "Waiting for review 3", "Active 6", "Suspended 1", "Rejected 2".
   - Table header on a #eef0f5 strip: Store, Owner, Status, Last change
   - Twelve 72px rows with thin lines, A to Z. "Store" has a 48px tile with the initials, the name in large bold text, and the web address under it, such as "/s/bolt-and-button".
   - BO, white on #7c3aed. Bolt & Button. Ivan Petrov. Rejected. Dec 4
   - BB, white on #7c3aed. Byte Bazaar. Dev Patel. Active. Approved Nov 11
   - CK, white on #c8461e. Copper Kettle. Karim Mansour. Active. Approved Nov 9
   - CO, #1c3b22 on #c9e4ca. Corner Kiln. Hana Sato. Rejected. Dec 7
   - LL, white on #2e3a59. Little Lantern. Amal Saleh. Waiting for review. Sent Dec 10
   - LO, white on #0f766e. Loom & Ladder. Mateo Reyes. Waiting for review. Sent again Dec 11
   - MM, #4a1b28 on #f4b6c2. Moss & Mortar. Leila Haddad. Active. Approved Nov 10
   - NK, white on #0f766e. Northwind Knits. Ingrid Olsen. Active. Approved Nov 9
   - PP, white on #2e3a59. Paper & Pine. Clara Weiss. Active. Approved Nov 12
   - PA, #4a1b28 on #f4b6c2. Petal and Pumice. Nadia Farid. Waiting for review. Sent Dec 12
   - RS, white on #c8461e. Rusty Spoke. Tom Becker. Suspended. Dec 9
   - ST, #1c3b22 on #c9e4ca. Salt Lane Tea. Yusuf Rahman. Active. Approved Nov 10
   - Panel footer: "Showing 1 to 12 of 12"

STATUS BADGES
White pills with a 1.5px outline, an icon and a label: Waiting for review (clock), Active (check), Suspended (pause, #b42318), Rejected (cross, #5a5878). The others are #1b1a3a. No green, yellow or blue.

DO NOT ADD
Approve or reject buttons, checkboxes, bulk actions, ratings, sales figures, charts, owner photos, email addresses, a second marigold button, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Store details

```text
Design the Store details page of the CommerceHub admin dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, demo strip, side navigation, panels, store tiles and badges from the approved Stores page in this project. "Stores" is the current item in the navigation.

GOAL
Sara rejected Loom & Ladder on Dec 9. The seller fixed it and sent it again. She compares it with what she asked for, then approves it or rejects it.

LOOK: RICH AND FULL
- As full and confident as the approved Stores page: one big shopfront, solid panels, large type. It must never look like plain text on a grey background.
- Every photo is a realistic, well-lit photo of woven baskets or wool rugs that fills its frame. No grey boxes or placeholder icons.
- White panels with 16px corners, a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The content fills the whole width beside the navigation.
- Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878. Page title, panel titles and big numbers use Anybody, extra wide and heavy.

PAGE, from top to bottom
1. Link "Back to stores" in #2234c9. A 72px #0f766e tile with "LO" in white, then the title "Loom & Ladder" with "Sent again by Mateo Reyes on Dec 11, 2026 at 4:30 PM" under it. At the end, the badge "Waiting for review" with a clock icon.
2. Two panels in one row:
   - Left, two thirds wide, white, "What shoppers will see": a shopfront that fills the width, about 360px tall. A #0f766e name band with "Loom & Ladder" in large white Young Serif. Below it a #d5ece8 window with #0f766e side frames and three large photos: a seagrass basket with handles, a rolled flat-weave rug in cream and rust, a round lidded basket. A slatted shutter in darker teal is rolled one quarter down and says "Opening soon". It stands on a 12px #1b1a3a bar.
   - Right, one third wide, solid #dfe3ff, "Your decision": "Is Loom & Ladder ready to open?" in very large type. Two lines, each with a large icon: "Approve: the store opens right away and can sell." "Reject: Mateo sees your reason, fixes it and sends it again." At the bottom, a large full-width #ffc531 pill "Approve store". Under it, a full-width white pill with a 1.5px #b42318 outline and #b42318 text: "Reject store".
3. Two panels in one row:
   - Left, half width, solid #1b1a3a with white text, "What you asked for": a large quote in 24px text: "The description doesn't say what you sell. Please add a few words about your products." Under it, with a cross icon: "Rejected by Sara Nabil on Dec 9, 11:20 AM".
   - Right, half width, white, "What the store says now": the description in 24px text: "Hand-woven seagrass baskets and flat-weave wool rugs, made in small batches." Under it, four rows with a bold label and a value: Store name "Loom & Ladder". Web address "/s/loom-and-ladder". Logo "No logo yet. Shoppers see LO". Owner "Mateo Reyes, mateo.reyes@example.com".
4. Two panels in one row:
   - Left, half width, white, "Status history": a vertical timeline with 40px icon circles joined by a line, newest first:
     - "Waiting for your decision", "Now" (the circle is solid #1b1a3a with a white clock)
     - "Sent again", Mateo Reyes, Dec 11, 4:30 PM
     - "Rejected", Sara Nabil, Dec 9, 11:20 AM. Under it, in a #eef0f5 box: "The description doesn't say what you sell. Please add a few words about your products."
     - "Sent for review", Mateo Reyes, Dec 8, 2:05 PM
   - Right, half width, white, "Balance and activity": three #eef0f5 boxes side by side, each with an icon, a very large number and a label: "$0.00" Available, "$0.00" Pending, "$0.00" Paid out. Under them, three wide rows with a large icon, a label and a very large number at the end: "Products" 3. "Orders" 0. "Newsletter subscribers" 0, with "Only the number is shown here, never the emails" under the label. At the bottom: "Sales start when the store opens." and two outlined pills: "See orders" and "See payouts".

DO NOT ADD
A "Suspend" or "Reactivate" button, a score or checklist, ID documents, bank details, a list of subscriber emails, messages to the seller, editable fields, "Edit store", the store's teal anywhere except the tile and the shopfront, a second marigold button, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a white panel that fills the full width, make the shopfronts, numbers and store tiles about 30% larger, and keep 24px between panels.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit photo that fills its frame: beeswax candles for Little Lantern, woven baskets and rugs for Loom & Ladder, soap bars for Petal and Pumice.` |
| Panels end at different heights | `Make the panels in each row end at the same height by enlarging the shopfronts, text and numbers and spacing the content evenly. Do not leave blank space at the bottom.` |
| The shutter is missing or hides the goods | `Show a slatted shutter rolled one third down from the top of each window, with "Opening soon" on it and the goods clearly visible below.` |
| Store colors spread across the page | `Use store colors only inside the store tiles and shopfronts. Table rows and panels keep the platform colors.` |
| The queue is in the wrong order (Stores) | `Order the three cards like this: Little Lantern, Loom & Ladder, Petal and Pumice.` |
| Approve and Reject look equally loud (Store details) | `Keep "Approve store" as the only #ffc531 pill. Make "Reject store" a white pill with a #b42318 outline and #b42318 text.` |
| Badges are green, yellow and red | `Make all badges white with an outline, a distinct icon and a label. Only "Suspended" uses #b42318.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The pages look full: shopfronts, solid panels, store tiles and big numbers, with no large blank spaces
- [ ] The frame, demo strip and tiles match the approved Alerts page
- [ ] The queue goes from the oldest date to the newest: Dec 10, Dec 11, Dec 12
- [ ] The pills add up: 3 waiting, 6 active, 1 suspended and 2 rejected make 12 stores
- [ ] Each status has its own icon and words, not only a color
- [ ] Each page has one marigold button: "Review store" on the first card, then "Approve store"
- [ ] "Reject store" is easy to find but quieter than "Approve store"
- [ ] Newsletter subscribers are only a number

## Save the results

Export the HTML to:

- `screens/admin_dashboard_screens/stores/code.html`
- `screens/admin_dashboard_screens/store-details/code.html`
