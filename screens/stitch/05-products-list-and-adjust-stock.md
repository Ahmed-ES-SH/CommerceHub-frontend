# Brief 5: Products list and Adjust stock

Screens V4 and V6 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for two pages, nothing more:**

1. Products list
2. Adjust stock panel, open over the Products list

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub vendor" Stitch project, with `DESIGN.md` already imported.
2. Approve the Overview page from brief 4 first. These prompts reuse its frame, table and badges.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Products list

```text
Design the Products page of the CommerceHub vendor dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, side navigation, panels and badges from the approved Overview page in this project. "Products" is the current item in the navigation.

GOAL
Karim finds a product, sees whether it is on sale and how many are available, and opens it to edit.

LOOK: RICH AND FULL
- A confident, busy shop office: solid panels, real product photos, big numbers. It must never look like a bare table on a grey background.
- Every image is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes or placeholder icons.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and big numbers use Anybody, extra wide and heavy.

PAGE, from top to bottom
1. Title "Products", with "Everything on the Copper Kettle shelf" under it. At the end, a #ffc531 pill: "Add product".
2. Four number panels in one row, each with a large icon: "On sale" 14 (solid #1b1a3a with white text). "Low in stock" 4. "Sold out" 1, with the number in #b42318. "Drafts" 1.
3. One large white panel with the controls and the table:
   - Filter pills: All 16 (selected, #1b1a3a fill), Active 14, Draft 1, Archived 1. At the end, a wide search field: "Search your products".
   - Table header on a #eef0f5 strip: Product, Category, Price, Available, Status, and an actions column.
   - Rows are 88px tall with a 64px pottery photo, the name in bold and a short description under it. Each row ends with an outlined pill "Adjust stock" and a "More" button with three dots.
   - Speckled stoneware mug, "Speckled oat glaze, 350 ml". Mugs and cups. $26.00. 12. Active
   - Ramen bowl, "Room for broth, noodles and toppings". Bowls and plates. $34.00. 8. Active
   - Dinner plates, set of 4, "27 cm, with a raw clay rim". Bowls and plates. $72.00. 5, low stock. Active
   - Espresso cups, pair, "Glazed inside only". Mugs and cups. $24.00. 10. Active
   - Wide serving bowl, "30 cm, for shared plates". Bowls and plates. $48.00. 3, low stock. Active
   - Pouring jug, "600 ml, with a drip-free spout". Home decor. $36.00. 4, low stock. Active
   - Bud vase, "2 options". Home decor. $22.00. 9, "Rust: 2 left". Active
   - Pasta plates, pair, "Wide rim, shallow well". Bowls and plates. $44.00. Sold out. Active
   - Stacking planter, "3 options". Home decor. $28.00 to $52.00. 0. Draft
   - Footed fruit bowl, "On a tall foot". Bowls and plates. $58.00. 4. Archived, without "Adjust stock"
   - Panel footer: "Showing 1 to 10 of 16", "Previous" (disabled) and "Next" as outlined pills

DETAILS
- "Low stock" is text with an icon under the number. "Sold out" is #b42318 with an icon.
- Status badges: Draft (pencil), Active (check), Archived (box, #5a5878).

DO NOT ADD
Checkboxes, bulk actions, import or export, charts, ratings, a grid view switch, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Adjust stock panel, open over the Products list

```text
Create a new screen: the approved Products page, dimmed, with an "Adjust stock" panel open over it on the right side. The panel is 560px wide and full height, white, with no drop shadow. Its content fills the full height, with no empty area at the bottom. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt.

GOAL
Karim adds 6 ramen bowls from a new batch and sees the result before saving.

PANEL, from top to bottom
1. Top area in solid #1b1a3a with white text: title "Adjust stock", a close button, a 112px photo of a ramen bowl, "Ramen bowl" in large type, and "1 L, SKU CPK-302-1"
2. Three equal boxes in #eef0f5 with very large numbers: "In stock" 9, "Reserved" 1, "Available" 8. Below them: "Reserved items are held for orders waiting for payment."
3. "What changed?" with two wide choice pills that share the full width: "Add stock" (selected, #1b1a3a fill) and "Remove stock" (outlined)
4. "How many?" with a large stepper across the full width: minus, 6, plus
5. "Note (optional)", a two-line field filled with "New batch from the kiln". Small text: "Shoppers can't see this."
6. Result area in #dfe3ff with large numbers: "In stock after this change" 9 to 15. "Available to shoppers" 8 to 14. The new numbers are bigger and bolder than the old ones.
7. Bottom bar, always visible: a wide #ffc531 pill "Save change" and an outlined pill "Cancel"

Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk, big numbers in Anybody. The photo is realistic and fills its frame.

DO NOT ADD
Stock history, warehouse or location fields, reorder levels, charts, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a white panel, make photos and numbers about 30% larger, and reduce the space between sections to 56px.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit product photo that fills its frame.` |
| Columns end at different heights | `Make the columns in each row end at the same height by enlarging the photos and spacing the content evenly. Do not leave blank space at the bottom.` |
| The frame changed | `Use exactly the same top bar, side navigation and page title as the approved Overview page.` |
| Checkboxes or bulk actions appear | `Remove the checkboxes and bulk actions. Each row has only "Adjust stock" and "More".` |
| Reserved or Available can be edited | `Reserved and Available are plain numbers. Only the amount to add or remove can be edited.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The page looks full: color areas, panels and photos, with no large blank spaces
- [ ] Every image is a real-looking photo
- [ ] The frame, panels and badges match the approved Overview
- [ ] Low stock and sold out use words and an icon, not only color
- [ ] In stock, Reserved and Available are clearly labeled
- [ ] The panel shows the result before saving: 15 in stock, 14 available

## Save the results

Export the HTML to:

- `screens/vendor_dashboard_screens/products/code.html`
- `screens/vendor_dashboard_screens/adjust-stock/code.html`
