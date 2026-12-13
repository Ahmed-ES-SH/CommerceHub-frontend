# Brief 19: Landing page builder and Store theme

Screens V11 and V12 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P1.

**This brief asks for two pages, nothing more:**

1. Landing page builder
2. Store theme

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

**How people reach Store theme:** it is not one of the eight navigation items. Karim opens it with the "Store theme" button at the top of the Landing page builder. "Landing page" stays the current item in the navigation, and a link leads back.

## Before you start

1. Use the "CommerceHub vendor" Stitch project, with `DESIGN.md` already imported.
2. Approve the Overview page from brief 4 first. Both prompts reuse its frame and panels.
3. For the first prompt, attach one screenshot of the built storefront: start the app and open `/en/s/copper-kettle`. It shows the page that Karim is editing.
4. For the second prompt, approve Create store from brief 8 first. Store theme uses the same color circles, typeface cards and shopfront.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Landing page builder

```text
Design the Landing page builder of the CommerceHub vendor dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, side navigation and panels from the approved Overview page in this project. "Landing page" is the current item in the navigation. The attached screenshot shows the store page being edited.

GOAL
Karim puts the sections of Copper Kettle's page in order, edits one of them, sees the result at once, and publishes it.

LOOK: RICH AND FULL
- A confident, busy shop office: solid panels, large type and a big, colorful preview. It must never look like a bare form on a grey background.
- Every photo is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes or placeholder icons.
- Content sits in white panels with 16px corners, a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Both columns end at the same height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page and panel titles use Anybody, extra wide and heavy.
- Fields are white with 10px corners, a 1.5px #5a5878 border and a bold label above.

PAGE, from top to bottom
1. Title "Landing page", with "The first page shoppers see at /s/copper-kettle" under it. At the end, an outlined pill "Store theme".
2. Full-width bar, solid #1b1a3a, white text: a large pencil icon, "Shoppers can't see your latest changes yet" in large type, and "Draft saved at 3:40 PM. Last published on Dec 2, 2026." under it. At the end, a large #ffc531 pill "Publish".
3. Two columns of equal height:
   LEFT, 440px, two white panels:
   - "Sections", with "5 on your page" at the end. Five rows, 64px tall. Each has a drag handle, a line icon, the section type in bold, its heading under it in small text, and two round outlined buttons with an up and a down chevron:
     - Hero, "Made on the wheel, fired twice" (up is disabled)
     - Featured products, "Fresh from the kiln" (selected: #dfe3ff fill, 2px #1b1a3a outline)
     - All products, "The whole shelf"
     - Text and image, "Two potters, one kiln"
     - Newsletter, "Hear about the next firing" (down is disabled)
     Then a full-width outlined pill "Add a section".
   - "Edit featured products":
     - Heading: "Fresh from the kiln", with "19 of 60 characters"
     - "Products", with "4 of 8 chosen". Four rows with a 56px photo, the name, up and down buttons and a cross button: Speckled stoneware mug. Ramen bowl. Dinner plates, set of 4. Bud vase. Then an outlined pill "Choose products".
     - At the bottom, a pill with a #b42318 outline and #b42318 text: "Remove section"
   RIGHT, 688px, one white panel as tall as the left column, "Preview of your draft", with two pills at the end: "Desktop" (selected, #1b1a3a fill) and "Mobile". Below, the whole store page, scaled to fill the panel. Its headings are #b23b0b Big Shoulders Display:
   - A #c8461e name band with "Copper Kettle" in large white Big Shoulders Display
   - A wide photo of stoneware on a shelf with a 10px #c8461e band on top. "Made on the wheel, fired twice" very large. "Mugs, bowls and plates thrown by hand in a two-person studio. No two pieces come out of the kiln quite alike."
   - "Fresh from the kiln". Four large photos stand on #fbe1d6 blocks on one #1b1a3a bar, each with a white price tag: mug $26.00, ramen bowl $34.00, dinner plates $72.00, bud vase $22.00, all "excl. tax". This section has a 3px #2234c9 outline and a small #1b1a3a label "Editing".
   - "The whole shelf", pills All, Mugs and cups, Bowls and plates, Home decor, and one row of four photos: espresso cups, latte mug, serving bowl, pouring jug
   - "Two potters, one kiln" beside a thick #c8461e post: "Copper Kettle is Maren and Jo, a wheel each and one gas kiln we fire every Thursday."
   - A #fbe1d6 panel: "Hear about the next firing", an email field and an outlined pill "Sign me up"

DO NOT ADD
Free placement, code or HTML fields, font or color controls, templates, undo history, visitor numbers, a second marigold button, the store's orange outside the preview, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Store theme

```text
Design the Store theme page of the CommerceHub vendor dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, side navigation and panels from the approved Landing page in this project, and the color circles, typeface cards and shopfront from the approved Create store page. "Landing page" is the current item in the navigation.

GOAL
Karim picks one color and one typeface for Copper Kettle, and sees them at once on everything that carries the store's name.

LOOK: RICH AND FULL
- It feels like painting your own shop sign: a big shopfront, bold color, large type. It must never look like a plain form on a grey background.
- Every photo is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes or placeholder icons.
- Content sits in white or solid dark panels with 16px corners, 24px inside padding and 24px gaps. White panels have a 1px #d3d6e3 border. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page and panel titles use Anybody, extra wide and heavy.

PAGE, from top to bottom
1. Link "Back to landing page" in #2234c9. Title "Store theme", with "The color and lettering on everything that carries your name" under it.
2. Two columns of equal height:
   LEFT, 540px, two white panels:
   - "Color": seven 56px circles with names under them: Paprika #c8461e (selected, with a thick #1b1a3a ring and a check), Teal #0f766e, Violet #7c3aed, Blush #f4b6c2, Sage #c9e4ca, Navy #2e3a59, Mustard #e0a526. Below, a 48px field "Your own color" with a small #c8461e square and "#C8461E" in it. Small text: "Any color works. We choose a text color that stays readable on it."
   - "Typeface": six equal cards in two rows, 112px tall. Each shows "Copper Kettle" in its own typeface, with the style's name below: Condensed (selected, #1b1a3a fill, white text), Serif, Slab, Typewriter, Rounded, Pixel
   RIGHT, 588px, one solid #1b1a3a panel with white text, "Your shopfront":
   - A large open shopfront that fills the width, about 360px tall. Name band in #c8461e with a kettle logo on a white tile and "Copper Kettle" in very large white Big Shoulders Display. Below it, a #fbe1d6 window with #c8461e side frames and three large pottery photos: a speckled mug, a ramen bowl, dinner plates. It stands on a 12px bar.
   - Below, two tiles side by side. "Your bag": a large #c8461e paper bag with "Copper Kettle" in white. "In the street directory": a white row with a thick #c8461e post, "Copper Kettle" in large #b23b0b Big Shoulders Display, "Wheel-thrown mugs, bowls and plates." and "14 products".
3. "Colors we work out for you", full-width white panel. Four large color blocks in one row, each 120px tall with 14px corners, a name and one line under it:
   - #c8461e block: "Your color", "Name band, window frame and bag"
   - #c8461e block with a very large white "Aa": "Text on your color", "White, because it is easy to read here"
   - White block with a 1px #d3d6e3 border and a very large #b23b0b "Aa": "Text on light areas", "A darker shade of your color"
   - #fbe1d6 block: "Window glass", "A light tint of your color"
4. "On your page", full-width white panel, three large previews side by side, equal height:
   - "Product card": a large square mug photo on #fbe1d6 with a 10px #c8461e band on top and a small #c8461e tag "Copper Kettle" in white. Below: "Speckled stoneware mug", "$26.00", "excl. tax", an outlined "Add" pill.
   - "Headings", on #eef0f5: a wide photo of stoneware on a shelf, then "Made on the wheel, fired twice" very large in #b23b0b Big Shoulders Display
   - "Newsletter box", a #fbe1d6 panel with a 10px #c8461e band on top: "Hear about the next firing" in #b23b0b Big Shoulders Display, "One email when a new batch comes out of the kiln. Seconds go to the list first.", an email field and an outlined "Sign me up" pill
5. Last bar of the page, solid #1b1a3a with 16px corners: "Shoppers see your new look as soon as you save" in large white type. At the end, a white outlined pill "Discard" and a large #ffc531 pill "Save changes".

DO NOT ADD
A "Publish" button, a text color picker, a second color, font size or spacing controls, logo upload, theme templates, dark mode, tabs, a second marigold button, the store's orange on buttons or the frame, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Make the preview fill its whole panel, make photos and headings about 30% larger, and keep 24px between panels.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit photo of handmade pottery that fills its frame.` |
| Columns end at different heights | `Make both columns end at the same height by enlarging the preview and its photos. Do not leave blank space at the bottom.` |
| The preview shows only the top of the page (Landing page) | `Show the whole store page in the preview, scaled down: name band, hero photo, featured products, all products, text and newsletter.` |
| The up and down buttons are missing (Landing page) | `Give every row in "Sections" two round outlined buttons with an up and a down chevron. Disable "up" on the first row and "down" on the last.` |
| The typeface cards look the same (Store theme) | `Set "Copper Kettle" in six clearly different typefaces: condensed sans, serif, slab serif, typewriter, rounded and pixel.` |
| The store's color spreads to buttons or the frame | `Use #c8461e only inside the previews and color blocks. Buttons are #ffc531 or outlined in #1b1a3a.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The pages look full: panels, photos and large previews, with no large blank spaces
- [ ] Both pages have the same frame as the approved Overview, with "Landing page" as the current item
- [ ] The builder shows five sections in order, and the selected one is also marked in the preview
- [ ] It is clear that shoppers can't see the draft until Karim publishes
- [ ] Color circles and typeface cards look like the ones on Create store
- [ ] There is no control for the text color
- [ ] Each page has one marigold button: "Publish", then "Save changes"
- [ ] The store's orange appears only in previews and color samples

## Save the results

Export the HTML to:

- `screens/vendor_dashboard_screens/landing-page/code.html`
- `screens/vendor_dashboard_screens/store-theme/code.html`
