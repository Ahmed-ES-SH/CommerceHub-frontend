# Brief 8: Create store and Store settings

Screens V2 and V10 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for two pages, nothing more:**

1. Create store
2. Store settings

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub vendor" Stitch project, with `DESIGN.md` already imported.
2. Approve the Overview page from brief 4 first. Store settings reuses its frame and panels.
3. Attach one screenshot to the first prompt: start the app, open `/en`, and capture the dark section near the bottom, "Letter your own front". It shows the shopfront with its shutter, the colors and the typefaces.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Create store

```text
Design the Create store page for CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. The attached screenshot shows how a shopfront, its shutter, colors and typefaces look.

GOAL
Nadia has an account but no store. She names her soap shop, chooses its look, watches the shopfront change, and sends it for review. Every field is already filled in.

LOOK: RICH AND FULL
- It feels like painting your own shop sign: bold color bands, a big shopfront, large type. It must never look like a plain form on a grey background.
- Main content sits in white or solid dark panels with 16px corners, 32px inside padding and 24px gaps. The page background #eef0f5 shows only as narrow gaps.
- Content is 1240px wide, centered. Columns side by side end at the same height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Large headings use Anybody, extra wide and heavy.
- Fields are white, 52px tall, with 10px corners, a 1.5px #5a5878 border and a bold label above.

PAGE, from top to bottom
1. Top bar: 64px, #1a2aa8, white text. CommerceHub logo. At the end: EN / عربي, "Account". There is no side navigation, because she has no store yet.
2. Awning, full page width, blue stripes #2234c9 and #2b3fd8 with a scalloped edge. On the left in white: a very large heading "Open your store", and "Set up your shopfront. Our team reviews every store before it opens." On the right, standing on the edge: a short row of four small painted shopfronts in #0f766e, #c8461e, #c9e4ca and #2e3a59.
3. Two columns of equal height:
   LEFT, 600px, two white panels:
   - "Your store":
     - Store name: "Petal and Pumice", with "16 of 20 characters"
     - Web address: "/s/" as fixed text, then "petal-and-pumice". A check icon and "This address is free. You can't change it later."
     - Description, three lines: "Small-batch soaps with rosewater, clay and oats, cut and cured by hand."
   - "Your look":
     - "Color": seven 48px circles with names under them: Paprika #c8461e, Teal #0f766e, Violet #7c3aed, Blush #f4b6c2 (selected, with a thick #1b1a3a ring and a check), Sage #c9e4ca, Navy #2e3a59, Mustard #e0a526. Beside them a small field "Your own color". Small text: "We choose a text color that stays readable on it."
     - "Typeface": six equal cards in two rows. Each shows "Petal and Pumice" in its own typeface, with the style's name below: Condensed, Serif (selected, #1b1a3a fill, white text), Slab, Typewriter, Rounded, Pixel
   RIGHT, 616px, one solid #1b1a3a panel with white text, "Your shopfront":
   - A large shopfront that fills the width, about 420px tall. Name band in #f4b6c2 with "Petal and Pumice" in large #4a1b28 Young Serif. Below it a #fbe4e9 window with #f4b6c2 side frames. A slatted shutter in a darker pink is rolled two thirds down and says "Opening soon". Soap bars on small stands show below it. It stands on a 12px bar.
   - Below, two tiles side by side. "Your bag": a large #f4b6c2 paper bag with the store's name on it. "In the street directory": a white row with a #f4b6c2 post, a #f4b6c2 tile with the initials "PP", the store's name in #a8324e Young Serif and its description.
4. "What happens next", full-width #dfe3ff panel, three steps in a row with very large numbers: 1 "Send your store for review". 2 "Add your logo and products while you wait". 3 "We approve it and your shutter rolls up".
5. Last panel, white, full width: "Good to know" with three short facts, each with a large icon: "One account can open one store." "No payment setup. CommerceHub collects the payments." "We keep 5% of each sale, before tax and shipping." At the end, a large #ffc531 pill "Send for review".

DO NOT ADD
A step-by-step wizard, plans or pricing tables, bank or card details, ID uploads, a logo upload, social links, customer quotes, a second marigold button, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Store settings

```text
Design the Store settings page of the CommerceHub vendor dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, side navigation and panels from the approved Overview page in this project. "Store settings" is the current item in the navigation.

GOAL
Karim updates his store's description and logo, and sees where shoppers will see them.

LOOK: RICH AND FULL
- A confident, busy shop office: solid panels, real product photos, large type. It must never look like a bare form on a grey background.
- Every photo is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes or placeholder icons.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and panel titles use Anybody, extra wide and heavy.
- Fields are white, 48px tall, with 10px corners, a 1.5px #5a5878 border and a bold label above.

PAGE, from top to bottom
1. Title "Store settings", with "How Copper Kettle appears on the street" under it. At the end, an outlined pill: "View store".
2. Two panels in one row:
   - Left, two thirds wide, "Store details":
     - Store name: "Copper Kettle", with "13 of 20 characters"
     - Web address: a locked #eef0f5 field with "/s/copper-kettle" and a lock icon, and an outlined pill "Copy link". Small text: "The address can't be changed, so saved links keep working."
     - Description, four lines: "Wheel-thrown mugs, bowls and plates. We are two potters with one gas kiln, and we fire it every Thursday."
   - Right, one third wide, "Logo": a large #fbe1d6 square that fills the width, with a simple #c8461e drawing of a kettle as the logo, shown whole. Below: "Up to 2 MB. We never crop your logo." Two outlined pills: "Replace logo" and "Remove". Then a 48px #c8461e tile with "CK" in white, and "Without a logo, shoppers see your initials."
3. "Where shoppers see it", full-width panel with three large previews side by side, equal height:
   - "Your shopfront", the widest: a #c8461e name band with the kettle logo on a white tile and "Copper Kettle" in large white Big Shoulders Display. Below it, a #fbe1d6 window with three large pottery photos: a speckled mug, a ramen bowl, dinner plates. It stands on a 12px #1b1a3a bar.
   - "The street directory": a white row with a thick #c8461e post, the logo, "Copper Kettle" in large #b23b0b Big Shoulders Display, the description and "14 products". Two more rows above and below it, faded: Northwind Knits and Salt Lane Tea.
   - "Your bags": a large #c8461e paper bag with "Copper Kettle" in white, a mug and a bowl peeking out, standing on a 12px #1b1a3a bar
4. Two panels in one row:
   - "Store status", solid #1b1a3a with white text: a large check icon, "Active" in very large type, "Shoppers can visit and buy." and "Approved on Nov 9, 2026"
   - "Delete store", white with a 1.5px #b42318 border: "This removes your shopfront, products and coupons for good. A store that has orders can't be deleted." A pill with a #b42318 outline and #b42318 text: "Delete store"
5. Last bar of the page, solid #1b1a3a with 16px corners: "You have unsaved changes" in white at the start. At the end, a white outlined pill "Discard" and a large #ffc531 pill "Save changes".

DO NOT ADD
Color or typeface pickers, bank details, tax or shipping settings, opening hours, social links, staff accounts, notification switches, tabs, a second marigold button, the store's orange anywhere except the logo and the previews, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a panel that fills the full width, make the shopfront previews about 30% larger, and keep 24px between panels.` |
| Columns end at different heights | `Make the columns in each row end at the same height by enlarging the shopfront preview and spacing the content evenly. Do not leave blank space at the bottom.` |
| The shutter is missing or fully closed | `Show a slatted shutter rolled two thirds down over the window, with "Opening soon" on it and the soap bars visible below.` |
| The typeface cards look the same | `Set the store's name in six clearly different typefaces: condensed sans, serif, slab serif, typewriter, rounded and pixel.` |
| The store's color spreads to buttons or the frame | `Use the store's color only in the shopfront, bag, directory row and logo. Buttons are #ffc531 or outlined in #1b1a3a.` |
| The logo is cropped | `Show the whole logo with space around it. Do not crop it into a circle.` |
| Images are grey boxes or icons (Store settings) | `Replace every placeholder with a realistic, well-lit photo of handmade pottery that fills its frame.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The pages look full: color areas, panels and large shopfront previews, with no large blank spaces
- [ ] Create store has no side navigation. Store settings has the same frame as the approved Overview
- [ ] The shopfront, bag and directory row use the chosen color and typeface
- [ ] The text on the store's color is easy to read
- [ ] Each page has one marigold button: "Send for review", then "Save changes"
- [ ] "Delete store" is clearly separate and not the loudest thing on the page

## Save the results

Export the HTML to:

- `screens/vendor_dashboard_screens/create-store/code.html`
- `screens/vendor_dashboard_screens/store-settings/code.html`
