# Brief 17: Set a new password and Account settings

Screens A1 and C6 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Set a new password is P0. Account settings is P1.

**This brief asks for two pages, nothing more:**

1. Set a new password
2. Account settings

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub website" Stitch project, with `DESIGN.md` already imported.
2. Approve the Cart page from brief 1 and the Checkout page from brief 3 first. Account settings reuses their awning, panels, form fields and footer.
3. Attach one screenshot to the first prompt: start the app, open `/en/forgot-password`, and capture the whole page. The new page is its next step and must look like its sister.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Set a new password

```text
Design the Set a new password page of CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the layout of the attached Forgot password page: the same slim header, the heading with a white card on the left, three numbered steps on the right, and the same footer line.

GOAL
Mona opened the link in her password reset email. She types one new password, sees that it is long enough, saves it and can sign in again.

LOOK: RICH AND FULL
- It is the Forgot password page, one step further and more colorful: a solid color panel behind the steps and a row of painted shopfronts along the bottom. It must never look like a small form alone on a grey background.
- The white card and the steps panel stand side by side on 12px #1b1a3a bars, have 16px corners and 40px inside padding, and end at exactly the same height.
- Every photo in a shop window is a realistic, well-lit product photo that fills its frame. No grey boxes or placeholder icons.
- Space between sections is 56px. No empty area is taller than 96px. The page background #eef0f5 shows only as narrow gaps.
- Text #1b1a3a, secondary text #5a5878. Content is 1240px wide, centered. Text font Familjen Grotesk, large headings Anybody, extra wide and heavy.

PAGE, from top to bottom
1. Slim header, 64px, #1a2aa8, white: the CommerceHub logo at the start, EN / عربي at the end. No other links and no cart.
2. A very large heading "Set a new password", with "Almost there. Choose a password you don't use anywhere else." under it.
3. Two columns of equal height:
   LEFT, 600px, the white card:
   - Title "Your new password"
   - "For the account" and, in bold, "mona.hassan@example.com", in a #eef0f5 strip with 10px corners and a person icon
   - One field, 56px tall, 10px corners, a 1.5px #5a5878 border. Label above: "New password". At the end of the label row, a text button "Show". The field has 14 dots in it.
   - Under the field, one line with a filled #1b1a3a check circle: "At least 8 characters"
   - A full-width #ffc531 pill, 56px tall: "Save new password"
   - A thin #d3d6e3 line, then "Remembered your password?" with the link "Back to sign in" in #2234c9
   RIGHT, 584px, a solid #dfe3ff panel:
   - Title "How password reset works"
   - Three steps from top to bottom, joined by a 2px #1b1a3a line. Each has a 56px circle, a bold title and one sentence.
     - A filled #1b1a3a circle with a white check: "Enter your email". "Use the address you signed up with as a shopper or vendor."
     - A filled #1b1a3a circle with a white check: "Open the reset link". "The link stays valid for 30 minutes and works once."
     - The current step, a white circle with a thick #1b1a3a ring and a large 3: "Set a new password". "Your saved bags and store settings stay right where you left them."
   - At the bottom of the panel, a white strip with a light bulb icon: "Three or four unrelated words are easy to remember and hard to guess."
4. The street: six shopfronts in one row, full content width, 260px tall, standing on one long 12px #1b1a3a bar. Each has a 48px name band in the store's color with the name in its own typeface, and a window in its light tint with one large product photo that fills it:
   - Northwind Knits, #0f766e, tint #d5ece8, Zilla Slab, folded wool sweaters
   - Salt Lane Tea, #c9e4ca with text #1c3b22, tint #e8f3e8, Young Serif, a teapot
   - Copper Kettle, #c8461e, tint #fbe1d6, Big Shoulders Display, speckled mugs
   - Paper & Pine, #2e3a59, tint #e0e4ef, Courier Prime, notebooks
   - Byte Bazaar, #7c3aed, tint #ece3fd, Silkscreen, a keyboard
   - Moss & Mortar, #f4b6c2 with text #4a1b28, tint #fbe4e9, Fredoka, plants in clay pots
5. Footer, #1b1a3a band: "CommerceHub is a portfolio demo. Payments run in Stripe test mode, and demo data resets every night."

DO NOT ADD
A second "Repeat password" field, the old password, a strength meter, a list of rules about symbols and capitals, a code field, sign-in with other services, a padlock picture, a second marigold button, drop shadows, gradients, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Account settings

```text
Design the Account settings page of CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the header, awning and footer from the approved Cart page and the form fields from the approved Checkout page in this project. In the header, "Sign in" becomes "Account" with a person icon. The cart count is 3.

GOAL
Mona Hassan checks her name and email, changes her password, and picks the language she reads CommerceHub in.

LOOK: RICH AND FULL
- It still feels like the shopping street: the striped awning, solid color panels, real product photos and large type. It must never look like a plain form on a grey background.
- Every image is a realistic, well-lit product photo that fills its frame. No grey boxes, empty frames or placeholder icons.
- Main content sits in white or solid color panels with 16px corners and 32px inside padding, standing on 12px #1b1a3a bars, with 24px gaps. The page background #eef0f5 shows only as narrow gaps.
- Panels in the same row have equal height. Space between rows is 56px. No empty area is taller than 96px.
- Text #1b1a3a, secondary text #5a5878. Content is 1240px wide, centered. Text font Familjen Grotesk, large headings Anybody, extra wide and heavy.
- Fields are white, 52px tall, with 10px corners, a 1.5px #5a5878 border and a bold label above.

PAGE, from top to bottom
1. Awning, full page width, blue stripes #2234c9 and #2b3fd8 with a scalloped edge. In white: a very large heading "Account settings", and "One account for every store on the street." At the end, two pills side by side: "My orders" (white outline) and "Account settings" (white fill, #1a2aa8 text, current).
2. Two panels in one row:
   - Left, two thirds wide, white, "Your details", with a large person icon beside the title:
     - Name: "Mona Hassan". Small text: "Stores see this name on your orders."
     - Email: "mona.hassan@example.com". Small text: "You sign in with this address."
     - A #ffc531 pill, 52px tall: "Save details"
   - Right, one third wide, solid #1b1a3a with white text, "Your orders": the number "6" as the largest thing in the panel, "orders from 6 stores" beside it. Below, six square product photos in two rows of three that fill the width: a speckled mug, a knitted beanie, a tea tin, an enamel mug, a pothos in a clay pot, a mug warmer. At the bottom, a full-width white outlined pill "See my orders".
3. Two panels in one row, equal width:
   - Left, white, "Password", with a large key icon beside the title. Two fields, one under the other, each with a "Show" text button at the end of its label row: "Current password" and "New password", both empty. Under the second: "At least 8 characters". An outlined pill "Change password".
   - Right, solid #dfe3ff, "Language", with a large globe icon beside the title and the text "We use it on every page and in the emails we send you." Below, two large choice cards side by side, 160px tall, 12px corners:
     - Selected: solid #1b1a3a, white text, a check in a circle at the corner, "English" in very large type, "Left to right" under it
     - Not selected: white with a 2px #1b1a3a outline, an empty circle at the corner, "العربية" in very large type, "Right to left" under it
4. One full-width panel, solid #1b1a3a with white text, about 300px tall, "Open your own store":
   - Left half: the title in very large type, "Any account can open one store. Choose your color and lettering, then our team reviews it before it opens.", and a white outlined pill "Open a store"
   - Right half: three painted shopfronts side by side that fill the height, in #0f766e, #f4b6c2 and #c9e4ca, each with a light window. Their slatted shutters are rolled two thirds down and say "Opening soon".
5. Footer, as on the Cart page.

DO NOT ADD
A profile photo or upload, a phone number, birthday, saved addresses, saved cards, notification switches, connected accounts, two-step sign-in, a list of devices, "Delete account", tabs or a side menu, a currency choice, a dark mode switch, a second marigold button, drop shadows, gradients, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a white panel, make photos, icons and headings about 30% larger, and reduce the space between sections to 56px.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit product photo that fills its frame.` |
| Panels end at different heights | `Make the panels in each row end at the same height by enlarging the fields, photos and type and spacing the content evenly. Do not leave blank space at the bottom.` |
| The new password page doesn't look like Forgot password | `Use the same slim header, heading size, white card and numbered circles as the attached Forgot password page.` |
| A second password field or a strength meter appears | `Keep one field, "New password", with the "Show" button and the line "At least 8 characters". Remove the strength meter and the repeat field.` |
| Both buttons on Account settings are marigold | `Only "Save details" is #ffc531. "Change password" is a pill with a 2px #1b1a3a outline and no fill.` |
| The Arabic card turns the page around | `Only the word on the second language card is Arabic. The rest of the page stays in English, left to right.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The pages look full: color panels, shopfronts and photos, with no large blank spaces
- [ ] Every image is a real-looking photo
- [ ] Set a new password looks like the next step of the built Forgot password page
- [ ] It has one password field with "Show" and the rule "At least 8 characters"
- [ ] Steps 1 and 2 are done, and step 3 is the current one
- [ ] Account settings has only name, email, password and language as settings
- [ ] Each page has one marigold button: "Save new password", then "Save details"

## Save the results

Export the HTML to:

- `screens/auth_screens/new_password/code.html`
- `screens/user_dashboard_screens/account-settings/code.html`
