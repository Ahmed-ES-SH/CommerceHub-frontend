# Build notes 16: Storefront sections and Signed-in header

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

## The four new sections

Each one is a new type in `storeSectionRegistry.tsx`, with its own component in `app/components/website/s/storeSlug/` and its own check in `storeSectionSchemas.ts`. The fields come from the backend's data model:

| Type | Fields |
|---|---|
| `categories_grid` | Heading (up to 120 characters), 1 to 12 categories |
| `banner` | Text (required, up to 200), button label (up to 40), button link (inside CommerceHub) |
| `text_image` | Heading (up to 120), body (required, up to 2,000), photo (optional), photo side |
| `faq` | Heading (up to 120), 1 to 20 questions (up to 200) with answers (up to 1,000) |

- Everything the seller writes is plain text. Line breaks in the body start a new paragraph. HTML is never shown as HTML.
- A section that doesn't pass its check is skipped, as the built sections are. The rest of the page still shows.
- Colors and typeface come from the store: `bg-store`, `text-store-on`, `text-store-tx`, `bg-store-tint` and `StoreHeading`. Check each section with Salt Lane Tea and Moss & Mortar too, because their colors are pale and need dark text.
- The order of the sections is the seller's choice. The same type can appear more than once.

### Categories grid

- A tile shows the category name in the page's language, the number of products the store has in it, and the photo of its newest product that has one.
- Pressing a tile scrolls to the store's product grid and turns on that category in its filter. Focus moves to the grid's heading. A message for screen readers says "Showing 5 products".
- The page address keeps the category, so the link can be shared and the back button works.
- **The page has no product grid:** show one after the last section when a tile is pressed.
- A category without products in this store is hidden. With no categories left, the section is hidden.
- With one or two categories, the tiles share the full width. With four or more, they wrap in rows of three.
- **No photo in the category:** the tile shows its newest product's line icon in the store's text color on the tint.

### Banner

- Without a button label or link, only the text is shown.
- The type size goes down as the text gets longer: 56px up to 70 characters, 40px up to 130, 30px above that.
- The bag is drawn by the code, with the store's color, name and handle. The seller doesn't upload a picture.

### Text and image

- The photo can be at the start or the end. The API calls the sides `left` and `right`: treat them as start and end, so the layout mirrors in Arabic.
- The photo fills its half. A body longer than the photo makes both halves taller.
- **It replaces the built `text` section.** Without a photo, it looks like that one: the heading beside the paragraphs, with the colored bar.

### FAQ

- The first question is open when the page loads. Each question opens and closes on its own, and several can be open.
- The whole row is the button. It works with the keyboard and tells screen readers if it is open. The plus turns into a minus.
- The two drawings beside the questions are the store's own product icons, chosen by the code.
- With one or two questions, the heading goes above them and the white panel takes the full width.

**Demo content for Copper Kettle's five questions:**

| Question | Answer |
|---|---|
| Can I put these in the dishwasher? | Yes. Everything is dishwasher safe and made to be used every day. |
| What are seconds? | Pieces with a small glaze flaw. They cost less, and they still hold coffee just fine. |
| Why does my mug look a little different from the photo? | We throw every piece by hand, so no two come out of the kiln quite alike. |
| When do new pieces arrive? | We fire the kiln every Thursday. New pieces go on the shelf after that. |
| How much is shipping? | $15.00 per order. It is free when your items come to $300.00 or more after discounts. |

## Built sections

- **Hero without a photo:** no picture, only a band of the store's color above the texts. The sample stores show their own photo.
- **Featured products** has a heading and products, no short text.
- **Newsletter:** the form signs the shopper up, signed in or not (plan 13, built, not merged yet). The button shows a spinner while it sends. After success the form is empty again.

| Answer | On the form |
|---|---|
| Saved, also for an address already on the list | "You're on {store}'s list." |
| Not an email address | "Enter an email address like name@example.com." |
| Not ticked | "Tick the box to agree to emails from {store}." |
| The store can't sell | "{store} isn't taking sign-ups right now. Your address wasn't saved." |
| Too many tries | "Too many tries. Wait a minute, then try again.", or the number of minutes |
| No usable answer | "We couldn't confirm it. Try again." |

## Account menu

**Who sees what**, in this order:

| Person | Items |
|---|---|
| Shopper without a store | My orders, Account settings, Open a store, Sign out |
| Seller | My orders, Account settings, Seller dashboard, Sign out |
| Admin without a store | My orders, Account settings, Open a store, Admin dashboard, Sign out |
| Admin with a store | My orders, Account settings, Seller dashboard, Admin dashboard, Sign out |

- The second line under "Seller dashboard" is the store's name. If the store isn't open, it says why instead: "Waiting for review", "Not approved" or "Suspended". The item stays, because the dashboard explains what to do.
- "Admin dashboard" has a shield icon. "Open a store" has a shopfront icon and goes to Create store.
- The vendor and admin dashboards use the same menu behind "Account" in their top bars.
- My orders and Account settings are P1. Hide each one until its page exists.

**Header links**

- "Sell on CommerceHub" is hidden for someone who already has a store. For a signed-in person without one, it goes to Create store, not to Register.
- Signed out: no "Account". "Sign in" stays as it is today.

**How it opens and closes**

- It opens with a click, Enter or Space. It doesn't open when the mouse passes over it.
- It closes with Escape, a click outside, or after choosing an item. Escape puts the focus back on "Account".
- Tab moves through the items in order. The item of the current page has a thick #1b1a3a bar at its start.
- On the menu's white background, focus is the cobalt outline. On the header it is the marigold one.

**States**

- **Not known yet:** public pages are prepared in advance, so the header can't know at first who is signed in. Keep an empty space as wide as "Account" until it does. Don't show "Sign in" first and then replace it.
- **Could not check:** show "Sign in".
- **Long names and emails:** cut with "…" after one line. The full text is available to screen readers.
- **Signing out:** the row says "Signing out…". Then go to the home page with the message "You're signed out". The cart count goes to 0, because the cart is saved in the account.
- **Sign out failed:** the menu stays open with the message "You're still signed in. Check your connection and try again."
- **Signed in for 7 days:** the sign-in ends by itself. The next page shows "Sign in" again. If the person was on a page that needs an account, they go to sign in and then come back.

**Demo accounts** have the same menu. Under the email, add one line: "Demo account. Its data resets every night."

## Mobile

- **Categories:** one column under 560px, with 240px tall photos. Two columns from 560px to 820px.
- **Banner:** text first, then the button. The bag is hidden.
- **Text and image:** the photo first, then the text, on either photo side
- **FAQ:** the colored heading area becomes a 120px band without drawings, with the questions below it
- **Account menu:** "Account" becomes its person icon only, 44px wide. The menu takes the full width under the header and also has Featured and Stores at the top, because the header links are hidden below 1080px.
- The language switch and the cart are visible at every size
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout. The menu opens under "حسابي" and lines up with the left edge. In the sections, the seller's text stays as written, in its own direction. Category names and the product count are translated. The plus, the bag and the photos don't mirror. Use Western digits.

| English | Arabic |
|---|---|
| Mugs and cups, Bowls and plates, Home decor | أكواب وفناجين، أوعية وأطباق، ديكور المنزل |
| 5 products, 6 products, 3 products | 5 منتجات، 6 منتجات، 3 منتجات |
| Showing 5 products | 5 منتجات معروضة |
| Account | حسابي |
| My orders | طلباتي |
| Account settings | إعدادات الحساب |
| Seller dashboard | لوحة تحكم متجرك |
| Admin dashboard | لوحة الإدارة |
| Open a store | افتح متجرك |
| Sign out, Signing out… | تسجيل الخروج، جارٍ تسجيل الخروج… |
| You're signed out | تم تسجيل خروجك |
| You're still signed in. Check your connection and try again. | ما زلت مسجّل الدخول. تحقّق من اتصالك وحاول مرة أخرى. |
| Waiting for review, Not approved, Suspended | بانتظار المراجعة، لم تتم الموافقة، موقوف |
| Demo account. Its data resets every night. | حساب تجريبي. تعود بياناته إلى حالتها الأولى كل ليلة. |

## Good to know

**Data:** every store page shows its published sections from the API. `CatalogueSeeder` writes the sample stores' pages. Copper Kettle's facts there are invented: two potters, one gas kiln, a firing every Thursday, seconds at a lower price. Karim's email and his cart of 3 items are invented too.

**The home page itself doesn't change.** It shows product icons today. If the Stitch result shows photos there, keep the built page and take only the header and the menu.

**The PRD and the code differ:** the PRD lists seven sections. The app has an eighth, `product_grid`, so shoppers can see everything a store sells and the category tiles have something to filter. The plain text section is "Text and image" without a photo. Field names and length limits are the same in the app and the API.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **A category tile filters the product grid on the same page.** The PRD has no store category page.
- **Section photos come from the store's own product photos.** The data model calls the field a product image key, so no extra upload is needed.

**A gap in the built header:** below 560px, "Sign in" is hidden and nothing replaces it, so a visitor on a phone can't reach it from the header. Use the same person icon for signed-out visitors, with Sign in, Create an account, Featured and Stores in its menu.

**Not in the PRD:** the name, email and store name inside the menu, hiding "Sell on CommerceHub" for sellers, and the bag and drawings in the banner and the questions.
