# Brief 24: Store emails

Emails E3 and E4 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P1.

**This brief asks for two pages, nothing more:**

1. Store approved email
2. Store rejected email

Each page is one normal web page in English, showing one email. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub emails" Stitch project from brief 23, with `DESIGN.md` already imported.
2. Approve the Order confirmation email from brief 23 first. These prompts reuse its top bar, awning strip, store window and footer.
3. Attach one screenshot of your approved Create store page from brief 8 to the first prompt. It shows Petal and Pumice's shopfront.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Store approved email

```text
Design the Store approved email page of CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, awning strip, store window and footer from the approved Order confirmation email in this project.

GOAL
Nadia's soap store was approved. She sees her shopfront open on the street, and knows what to do first.

LOOK: RICH AND FULL
- One email, exactly 640px wide, centered on a 1440px page with a plain #eef0f5 background, without a mail app around it. The sides stay empty.
- It feels like opening day: her shopfront is the star, with bold color bands, large photos and very large type. It must never look like plain text.
- Bands touch each other and fill the full 640px, with 32px inside padding. No empty area inside the email is taller than 48px.
- Simple enough for mail apps: one main column of straight rectangular bands, at most three cells side by side. Nothing overlaps. No text on top of photos.
- Every image is a realistic, well-lit photo that fills its frame. No grey boxes.
- Text #1b1a3a, secondary text #5a5878, 17px Familjen Grotesk. Headings and big numbers use Anybody, extra wide and heavy.

EMAIL, from top to bottom
1. The same top bar, with "Store approved" at the end, and the same awning strip.
2. Solid #2234c9 band, white text. Heading, 52px: "Your store is open". Below: "Good news, Nadia. We approved Petal and Pumice. Shoppers can visit it and buy from it now." A large #ffc531 pill, 52px tall: "Open dashboard".
3. Her shopfront, the largest part of the email:
   - A 104px #f4b6c2 band with "Petal and Pumice" centered in 48px #4a1b28 Young Serif
   - Below it, a #fbe4e9 area with 12px side frames in #f4b6c2. Three equal square photos side by side, 176px each: a pink rosewater soap bar, a stack of grey clay soap bars, an oat soap bar on a wooden dish.
   - Under the photos, in the same area: "Small-batch soaps with rosewater, clay and oats, cut and cured by hand." in large #4a1b28 text. Then "/s/petal-and-pumice" in bold at the start, and a #1b1a3a outlined pill "View store" at the end.
   - A 12px #1b1a3a bar closes the shopfront at the bottom.
4. "Your first three steps", #dfe3ff band. Three white panels with 16px corners, stacked, 16px apart. Each has a 72px #1b1a3a square with a large white number at the start, then a bold title, one line of text and a #2234c9 underlined link:
   - 1 "Check your products". "Each one needs photos, a price and the number you have in stock." Link: "Go to products"
   - 2 "Add your logo". "Without one, shoppers see your store's initials." Link: "Go to store settings"
   - 3 "Build your landing page". "Choose the sections shoppers see first." Link: "Go to landing page"
5. "How you get paid", solid #1b1a3a band, white text, two equal cells, each with a 72px number and one line under it:
   - "5%" in #ffc531, "Our fee on each sale, before tax and shipping."
   - "7 days" in #ffc531, "Your share of each sale stays on hold. Then it is ready to be paid out."
6. White band, two cells side by side, equal height:
   - Left, 280px, a photo that fills the cell from edge to edge: hands wrapping a small parcel in brown paper on a wooden shop counter
   - Right: "No payment setup" in large type, "CommerceHub collects the payments and records every payout on your Balance page. We never ask for your bank details."
7. The same footer: "You get this email because you opened a store on CommerceHub." "CommerceHub is a portfolio demo. Payments run in Stripe test mode, so no real money moves." A white underlined link: "Your dashboard".

DO NOT ADD
A mail app window, inbox list, sender line or reply buttons. Confetti, trophies, people's faces, sales numbers, product prices, ratings, plans or pricing tables, social media icons, an unsubscribe link, a second marigold button, drop shadows, gradients, scalloped edges, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Store rejected email

```text
Design the Store rejected email page of CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, awning strip, number squares and footer from the approved Store approved email in this project.

GOAL
Mateo's store was not approved. He sees the reason in plain words, knows how to fix it, and feels welcome to try again.

LOOK: RICH AND FULL
- One email, exactly 640px wide, centered on a 1440px page with a plain #eef0f5 background, without a mail app around it. The sides stay empty.
- Kind, clear and as colorful as the approved Store approved email: solid color bands, a large photo, large type. It must never look like plain text or like a warning.
- Bands touch each other and fill the full 640px, with 32px inside padding. No empty area inside the email is taller than 48px.
- Simple enough for mail apps: one main column of straight rectangular bands, at most two cells side by side. Nothing overlaps. No text on top of photos.
- Every image is a realistic, well-lit photo that fills its frame. No grey boxes.
- Text #1b1a3a, secondary text #5a5878, 17px Familjen Grotesk. Headings and big numbers use Anybody, extra wide and heavy.

EMAIL, from top to bottom
1. The same top bar, with "Store review" at the end, and the same awning strip.
2. Solid #2234c9 band, white text. Heading, 48px: "Your store isn't approved yet". Below: "Hi Mateo. Thank you for sending us Loom & Ladder. Something needs to change before it can open. You can fix it and send it again."
3. White band with the reason, the most important part of the email. Inside it, one panel with a 2px #b42318 outline and 16px corners, 28px padding. An info icon and a bold #b42318 title: "Reason from our team". Then in 26px #1b1a3a type: "The description doesn't say what you sell. Please add a few words about your products." Below, small: "Reviewed on Dec 9, 2026". Under the panel, a full-width #ffc531 pill, 56px tall: "Fix and resend".
4. "What you sent us", the store in its own look:
   - An 88px #0f766e band with "Loom & Ladder" in 44px white Young Serif
   - Below it, a #d5ece8 area with 12px side frames in #0f766e. At the start, a 240px square photo of woven baskets and rolled wool rugs on a wooden shelf. Beside it, a white panel of the same height with three rows, each a small label and a bold value: "Store name" Loom & Ladder. "Web address" /s/loom-and-ladder. "Description" "A small family workshop."
   - A 12px #1b1a3a bar closes it at the bottom.
5. "How to open your store", #dfe3ff band with three rows. Each has a 64px #1b1a3a square with a large white number, a bold title and one line of text:
   - 1 "Change what our team asked for". "Everything you filled in is saved."
   - 2 "Send your store again". "It goes back to our team for review."
   - 3 "We email you the answer". "Once it is approved, shoppers can visit and buy."
6. Two cells side by side, equal height:
   - Left, 320px, a photo that fills the cell from edge to edge: a hand painting letters on a wooden shop sign with a thin brush
   - Right, 320px, solid #1b1a3a, white text: "Get your shelves ready" in large type, "You can already add products, photos and your logo. They are ready when your store opens."
7. The same footer: "You get this email because you sent a store for review on CommerceHub." "CommerceHub is a portfolio demo. Payments run in Stripe test mode, so no real money moves." A white underlined link: "Your dashboard".

DO NOT ADD
A mail app window, inbox list, sender line or reply buttons. Red bands, big crosses, stop signs, sad faces, the word "rejected", the name of the person who reviewed it, deadlines, a list of rules, an appeal form, social media icons, an unsubscribe link, a second marigold button, drop shadows, gradients, scalloped edges, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The email looks empty. Keep it 640px wide, but make every part a solid color band that fills the 640px, and make photos, numbers and the shopfront about 30% larger. The sides of the page stay empty.` |
| The email fills the whole page | `Make the email exactly 640px wide and center it. Show only the plain #eef0f5 background on both sides.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit photo that fills its frame.` |
| Columns end at different heights | `Make the cells in each row end at the same height, so photos and colors form one straight band. Do not leave blank space at the bottom.` |
| The store's color spreads to buttons or bands | `Use the store's color only in its name band, window and side frames. Buttons are #ffc531 or outlined in #1b1a3a.` |
| Shapes overlap, or text sits on photos | `Make every part a plain rectangle in one column. Put text beside or below photos, never on top, and let nothing overlap.` |
| The rejected email looks harsh | `Use #b42318 only for the thin outline and title of the reason panel. Keep the other bands blue, light blue, teal and dark, as in the Store approved email.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The email is 640px wide and centered, with nothing beside it
- [ ] It looks full: color bands, photos and a large store name, with no large blank spaces inside
- [ ] Every image is a real-looking photo
- [ ] Only straight bands and cells. Nothing overlaps, and no text sits on a photo
- [ ] Petal and Pumice is blush with Young Serif, Loom & Ladder is teal with Young Serif
- [ ] The reason is easy to find, and the rejected email still feels friendly
- [ ] Each email has one marigold button: "Open dashboard", then "Fix and resend"
- [ ] The top bar, awning strip and footer match the order emails from brief 23

## Save the results

Export the HTML to:

- `screens/email_screens/store-approved/code.html`
- `screens/email_screens/store-rejected/code.html`
