# Brief 6: Add or edit product

Screen V5 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for one page, nothing more:**

1. Add product, filled in with a product that has options

Edit product is the same page with a different title, so it needs no design of its own. Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub vendor" Stitch project, with `DESIGN.md` already imported.
2. Approve the Overview page from brief 4 first. This prompt reuses its frame, panels and shopfront preview.

## Prompt: Add product

```text
Design the Add product page of the CommerceHub vendor dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, side navigation and panels from the approved Overview page in this project. "Products" is the current item in the navigation.

GOAL
Karim adds a teapot in two sizes and three glazes, with photos, prices and stock, and sees how shoppers will see it. Every field is already filled in.

LOOK: RICH AND FULL
- A confident, busy shop office: solid panels, large product photos, clear numbers. It must never look like a bare form on a grey background.
- Every image is a realistic, well-lit photo of the same handmade stoneware teapot and fills its frame. No grey boxes or placeholder icons.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and panel titles use Anybody, extra wide and heavy.
- Fields are white, 48px tall, with 10px corners, a 1.5px #5a5878 border and a bold label above.

PAGE, from top to bottom
1. Link "Back to products" in #2234c9. Title "Add product", with "A new piece for the Copper Kettle shelf" under it.
2. Two panels in one row:
   - Left, two thirds wide, "Basics":
     - Name: "Stoneware teapot"
     - Web address: "/s/copper-kettle/products/" as fixed text, then "stoneware-teapot"
     - Description, four lines: "A wheel-thrown teapot with a built-in strainer and a spout that doesn't drip. Holds two cups or four, depending on the size."
     - Category, a dropdown: "Food and drink > Teaware"
     - Status, two wide choice cards side by side. "Active" (selected, #1b1a3a fill, white text, check icon): "On sale in your store." "Draft" (outlined, pencil icon): "Only you can see it."
   - Right, one third wide, "What shoppers see": a tall shopfront preview that fills the panel. Name band in #c8461e with "Copper Kettle" in white Big Shoulders Display. Below it, a #fbe1d6 window with a large teapot photo, "Stoneware teapot" in #b23b0b Big Shoulders Display, "$38.00", "$44.00" crossed out, "excl. tax", and text pills: Small (selected), Large, Oat (selected), Rust, Ink. It stands on a 12px #1b1a3a bar.
3. "Photos", full-width panel. Under the title: "The first photo is the main one. All options share these photos."
   One row of six equal squares that fills the width:
   - Four teapot photos: front view with the label "Main photo", from above, pouring tea, close-up of the glaze. Each has a small white "Remove" button with a bin icon and a drag handle.
   - A fifth photo, dimmed, with a progress bar and "Uploading, 60%"
   - An upload square in #dfe3ff with a dashed #2234c9 border and a large icon: "Add photos", "Up to 5 MB each"
4. "Options and prices", full-width panel:
   - Two choice pills: "One version" and "Several options" (selected, #1b1a3a fill)
   - Two #eef0f5 boxes side by side, each with an option name field and its values as removable white pills. "Size": Small, Large, "Add value". "Glaze": Oat, Rust, Ink, "Add value". Below them, an outlined pill: "Add another option"
   - A table with its header on a #eef0f5 strip: Option, SKU, Price, Old price (optional), In stock, and an actions column. Rows are 72px tall. SKU, prices and stock are fields. Each row ends with a bin icon button.
     - Small, Oat. CPK-317-1. $38.00. $44.00. 6
     - Small, Rust. CPK-317-2. $38.00. Empty. 5
     - Small, Ink. CPK-317-3. $38.00. Empty. 4
     - Large, Oat. CPK-317-4. $56.00. Empty. 3
     - Large, Rust. CPK-317-5. $56.00. Empty. 2
     - Large, Ink. CPK-317-6. $56.00. Empty. 4
   - Under the table: "Prices are before tax. An old price is shown crossed out, and must be higher than the price."
   - A #dfe3ff strip with three large numbers: "Options" 6, "In stock" 24, "Price range" $38.00 to $56.00
5. Last bar of the page, solid #1b1a3a with 16px corners: "Not saved yet" in white at the start. At the end, a white outlined pill "Cancel" and a large #ffc531 pill "Save product".

DO NOT ADD
A step-by-step wizard, a text formatting toolbar, color circles, a photo for each option, tags, weight, barcode, SEO fields, scheduling, a second marigold button, the store's orange anywhere except the shopfront preview, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a white panel that fills the full width, make the teapot photos about 30% larger, and keep 24px between panels.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit photo of the same stoneware teapot that fills its frame.` |
| Basics and the preview end at different heights | `Make "Basics" and "What shoppers see" end at the same height by enlarging the teapot photo in the preview. Do not leave blank space at the bottom.` |
| The form becomes several steps | `Show the whole form on one page: Basics, Photos, then Options and prices. Remove the steps.` |
| The options table is too wide or cramped | `Make the options table fill the panel without sideways scrolling. Give "Option" and "SKU" the most space, and keep the price and stock fields narrow.` |
| Color circles appear | `Replace the color circles with text pills: Oat, Rust, Ink.` |
| The frame changed | `Use exactly the same top bar, side navigation and page title as the approved Overview page.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The page looks full: panels, large photos and the shopfront preview, with no large blank spaces
- [ ] Every image is a real-looking photo of the same teapot
- [ ] The frame and panels match the approved Overview
- [ ] The table has six rows, one for each size and glaze, and each has its own SKU, price and stock
- [ ] Photos belong to the product, not to one option
- [ ] "Save product" is the only marigold button
- [ ] The store's orange appears only in the shopfront preview

## Save the result

Export the HTML to:

- `screens/vendor_dashboard_screens/product-form/code.html`
