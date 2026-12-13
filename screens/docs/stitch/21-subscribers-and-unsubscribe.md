# Brief 21: Newsletter subscribers and Unsubscribe

Screens V15 and W6 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P1.

**This brief asks for two pages, nothing more:**

1. Newsletter subscribers, for the seller. Stitch project **"CommerceHub vendor"**
2. Newsletter unsubscribe, for the shopper. Stitch project **"CommerceHub website"**

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

The two prompts go into **two different Stitch projects**. Don't paste them one after the other in the same project.

| Prompt | Stitch project | Approve first | Look |
|---|---|---|---|
| 1. Newsletter subscribers | CommerceHub vendor | Overview, brief 4 | Dashboard with side navigation |
| 2. Newsletter unsubscribe | CommerceHub website | Cart, brief 1, and Product, brief 2 | Shopping street with awning and shop window |

`DESIGN.md` is already imported in both projects. For the first prompt, attach one screenshot of the "Hear about the next firing" box at the bottom of the built page `/en/s/copper-kettle`.

## Prompt 1: Newsletter subscribers (project "CommerceHub vendor")

```text
Design the Subscribers page of the CommerceHub vendor dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, side navigation, panels and table from the approved Overview page in this project. "Subscribers" is the current item in the navigation. The attached screenshot shows the newsletter box on the store page.

GOAL
Karim sees who wants news from Copper Kettle and exports the list, so he can write to them with another tool. CommerceHub doesn't send newsletters.

LOOK: RICH AND FULL
- A confident, busy shop office: solid panels, a very big number, real photos. It must never look like a bare list on a grey background.
- Every photo is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes or placeholder icons.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title, panel titles and big numbers use Anybody, extra wide and heavy.

PAGE, from top to bottom
1. Title "Subscribers", with "People who asked for news from Copper Kettle" under it. At the end, a large #ffc531 pill "Export CSV" with a download icon.
2. Two panels in one row:
   - Left, 35% wide, solid #1b1a3a with white text: a large envelope icon, "37" as the largest number on the page, "subscribers" in large type, and "Latest sign-up on Dec 11, 2026"
   - Right, 65% wide, solid #dfe3ff, "Write to them with your own email tool", with "CommerceHub collects the emails for you, but doesn't send newsletters." under it. Below, three steps in one row, each with a very large number in a 64px white circle with a 2px #1b1a3a outline:
     - 1 "Export your list", "You get a CSV file with every subscriber."
     - 2 "Open it in your email tool", "Most tools can import a CSV file."
     - 3 "Add the unsubscribe link", "Each person has their own link in the file."
3. Two columns of equal height:
   LEFT, 60% wide, one white panel, "Your list", with "Newest first" at the end:
   - Table header on a #eef0f5 strip: Email, Signed up
   - Ten rows, 64px tall, with thin #d3d6e3 lines between them. Each starts with a 40px #dfe3ff circle with an envelope icon, then the email in bold. The date is at the end of the row.
     - lina.farouk@example.com, Dec 11, 2026
     - hannah.weber@example.com, Dec 10, 2026
     - sam.carter@example.com, Dec 9, 2026
     - youssef.adly@example.com, Dec 7, 2026
     - maya.lind@example.com, Dec 6, 2026
     - grace.miller@example.com, Dec 4, 2026
     - huda.samir@example.com, Dec 3, 2026
     - peter.novak@example.com, Dec 2, 2026
     - salma.reda@example.com, Dec 1, 2026
     - omar.khaled@example.com, Nov 30, 2026
   - Panel footer: "Showing 1 to 10 of 37", "Previous" (disabled) and "Next" as outlined pills
   RIGHT, 40% wide, two white panels that together are as tall as the left one:
   - "Where shoppers sign up": a large preview of the newsletter box on the store page. On top, a wide photo of mugs and bowls on a wooden shelf, 200px tall. Under it, a #fbe1d6 box with a 10px #c8461e band on top: "Hear about the next firing" in large #b23b0b Big Shoulders Display, "One email when a new batch comes out of the kiln. Seconds go to the list first.", an email field with "name@example.com", an outlined pill "Sign me up", and a checkbox with "I agree to receive emails from Copper Kettle. Unsubscribe any time." Below the preview, an outlined pill "Edit this section".
   - "What's in the file": a small drawing of a spreadsheet with thick #1b1a3a lines, a header row with three columns, "Email", "Signed up" and "Unsubscribe link", and two rows: "lina.farouk@example.com", "Dec 11, 2026", a link icon, and "hannah.weber@example.com", "Dec 10, 2026", a link icon. Below it: "Only people who are subscribed now. Anyone who unsubscribed is left out."

DO NOT ADD
A "Send" or "Write newsletter" button, campaigns, email templates, open or click rates, growth charts, percentages, names or photos of people, checkboxes in the list, delete buttons, an "Add subscriber" button, names of email companies, a second marigold button, the store's orange outside the preview, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Newsletter unsubscribe (project "CommerceHub website")

```text
Design the Unsubscribe page for CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the header, striped awning, shop windows and footer from the Cart page, and the product cards from the Product page in this project. In the header, show "Sign in", and "Cart" without a number.

GOAL
Mona opened a link in an email from the store Copper Kettle. With one click she stops its newsletter. She doesn't need to sign in.

LOOK: RICH AND FULL
- The page feels like a lively shopping street: bold color bands, real product photos and large type. It must never look like a small box on an empty grey page.
- Every image is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes, empty frames or placeholder icons.
- Main content sits in solid color areas or white panels with 16px corners, standing on a 12px #1b1a3a bar. The page background #eef0f5 shows only as narrow gaps.
- Space between sections is 56px. No empty area is taller than 96px. Columns side by side end at the same height.
- Text #1b1a3a, secondary text #5a5878. Content is 1240px wide, centered. Text font Familjen Grotesk, large headings Anybody, extra wide and heavy.

PAGE, from top to bottom
1. Awning, full page width
Vertical stripes of #2234c9 and #2b3fd8 with a scalloped bottom edge. On it in white: a very large heading "Stop emails from Copper Kettle?", and "One click is enough. You don't need to sign in."

2. Shop window, full content width
An 80px name band in #c8461e with "Copper Kettle" in large white Big Shoulders Display, "Wheel-thrown mugs, bowls and plates." beside it, and "Visit store" as a white outlined pill. Below, a window in #fbe1d6 with 12px #c8461e side frames, standing on a 12px #1b1a3a bar. Two columns fill it, 480px tall:
- Left, 580px: one large photo of speckled mugs and bowls on a wooden shelf
- Right, a white panel as tall as the photo:
  - A large line icon of an open envelope in a 72px #fbe1d6 circle
  - "This address leaves the list", then "mona.hassan@example.com" in very large bold type on one line
  - "You won't get Copper Kettle's newsletter anymore."
  - A full-width, 56px tall #ffc531 pill: "Unsubscribe"
  - A full-width, 56px tall outlined pill: "Keep getting emails"

3. "What changes, and what doesn't"
Three panels in one row, equal height, each with a very large icon, a title in large type and one sentence:
- Solid #1b1a3a with white text, bag icon: "Your orders", "You still get emails about orders you place."
- White on a #1b1a3a bar, street of shops icon: "Other stores", "Newsletters from other stores don't change."
- Solid #dfe3ff, turning arrow icon: "Changed your mind?", "You can sign up again on Copper Kettle's page."

4. "On the shelf at Copper Kettle", with a #2234c9 link "See all 14 products"
Four product cards in one row. Each has a large square photo on #fbe1d6 with a 10px #c8461e band on top, the name, and the price with "excl. tax":
- Speckled stoneware mug, $26.00
- Ramen bowl, $34.00
- Tall latte mug, $29.00
- Seconds mug, mixed glazes, $18.00, old price $26.00 crossed out

5. Footer
The same #1b1a3a band as on the Cart page.

DO NOT ADD
A form that asks why, a sign-in form, an email field, a list of other newsletters, checkboxes, sad faces or text that makes the shopper feel guilty, discounts for staying, "Add" buttons, a second marigold button, reviews, drop shadows, gradients, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time, in the project of that page.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a white panel that fills the full width, make photos, icons and numbers about 30% larger, and remove blank space between sections.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit photo of handmade pottery that fills its frame.` |
| Columns end at different heights | `Make the columns in each row end at the same height by enlarging the photos and spacing the content evenly. Do not leave blank space at the bottom.` |
| A send button or campaign appears (Subscribers) | `Remove it. CommerceHub doesn't send newsletters. The only main action is "Export CSV".` |
| Charts or open rates appear (Subscribers) | `Remove all charts, rates and percentages. Keep only the number of subscribers: 37.` |
| The side navigation appears (Unsubscribe) | `This is a page for shoppers. Remove the side navigation and use the header, awning and footer from the Cart page.` |
| The page asks for a reason or a sign-in (Unsubscribe) | `Remove the questions and fields. The page has only two buttons: "Unsubscribe" and "Keep getting emails".` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The pages look full: color areas, panels and photos, with no large blank spaces
- [ ] Subscribers is in the vendor project, Unsubscribe in the website project
- [ ] Subscribers says clearly that CommerceHub doesn't send newsletters, and has no send button
- [ ] The count is 37, both in the big number and under the list
- [ ] Unsubscribe names Copper Kettle in the heading and shows the email address
- [ ] Both buttons on Unsubscribe are equally large and easy to read
- [ ] Each page has one marigold button: "Export CSV", then "Unsubscribe"

## Save the results

Export the HTML to:

- `screens/vendor_dashboard_screens/subscribers/code.html` (from "CommerceHub vendor")
- `screens/website_screens/unsubscribe/code.html` (from "CommerceHub website")
