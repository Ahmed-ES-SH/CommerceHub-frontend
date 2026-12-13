# Build notes 2: Product page

For the developer, **not for Stitch**. This is the agreed content for the states, mobile layout and Arabic text of these pages. It was first written as design prompts, so it describes screens, but no separate designs are needed.

## Stock and cart states

```text
Create a new screen: a state sheet for the approved Product page. Show only the right column of the shop window, repeated six times in a grid on the same #d5ece8 background, with a short plain title above each one. Keep all styles exactly the same.

1. "Checking stock": the stock line says "Checking stock…" and "Add to bag" is disabled.
2. "Low stock": size S is selected. The stock line says "Only 4 left".
3. "This option is sold out": size XL is selected. The stock line says "Moss in XL is sold out. Try another size or color." "Add to bag" is disabled.
4. "Everything is sold out": all size pills are crossed out. The stock line says "Sold out". No stepper. The button says "Sold out" and is disabled.
5. "Quantity limit": the stepper shows 10 and plus is disabled. Text under it: "You can buy up to 10 of one item."
6. "Stock check failed": the stock line says "We couldn't check the stock." with a text link "Try again". "Add to bag" is disabled.

Disabled controls are at 50% opacity. Messages stay at full strength. Sold out messages use #b42318 with an icon, never color alone.

Below the grid, add one message bar titled "After adding": a #1b1a3a pill with white text "Added Merino hoodie to your Northwind Knits bag" and a #ffc531 link "View cart".
```

## Simple product, another store, no photos

```text
Create a new screen: the same Product page for a different store and a simple product. Keep the layout exactly the same and change only what is listed.

STORE
- Salt Lane Tea. Name band and side frames #c9e4ca, with the store name and the "Visit store" outline in #1c3b22. Window background #e8f3e8. Store name and product name in the font Young Serif, product name in #2f6b3a.

PRODUCT
- Breadcrumb: The street > Salt Lane Tea > Sencha, 100 g tin
- Category: Tea
- Name: Sencha, 100 g tin
- Price: $18.00, excl. tax. No old price.
- No options at all: remove both option groups and close the gap.
- Stock line: "In stock"
- Text under the button: "This goes in your Salt Lane Tea bag and is paid on its own."
- Description: "A bright, grassy first-flush sencha from Shizuoka."

NO PHOTOS
This seller has not uploaded photos. In place of the large photo, show a square with a soft white fill and 14px corners, holding a simple line drawing of a tea tin in #2f6b3a. No thumbnails.
```

## Mobile

```text
Create a mobile version of the approved Product page for the Merino hoodie, 360px wide, with the same content.

- Header: logo, language switch and cart only.
- Breadcrumb: only a link back to "Northwind Knits".
- Name band: 56px tall, with the store name and "Visit store".
- The window is one column with 8px side frames: photo, thumbnails, category, product name, price, options, stock line, stepper, then a full-width "Add to bag" button.
- The kerb, then the description.
- Pills, stepper controls and buttons are at least 44px tall. Pills wrap to a new line when needed.
- Nothing scrolls sideways.

Do not add a sticky bottom bar.
```

## Arabic

```text
Create an Arabic version of the approved desktop Product page for the Merino hoodie, right-to-left. Mirror the whole layout: photos move to the right column, the buying controls to the left, and the breadcrumb starts from the right with its separators pointing left.

FONTS
Arabic headings use Lalezar. All other Arabic text uses Readex Pro with line height 1.75. No letter spacing on Arabic text.

DO NOT MIRROR OR TRANSLATE
The logo, photos, store name, product name, option names and values, and the description. Sellers write these once, so they stay in English. Keep the description left-to-right.

Use Western digits. Write prices like this: 64.00 US$

ARABIC TEXT
- Header: المختارات، المتاجر، بِع على CommerceHub، تسجيل الدخول، السلة
- The street: الشارع
- Visit store: زُر المتجر
- Knitwear: ملابس صوفية
- excl. tax: غير شامل الضريبة
- In stock: متوفر
- Add to bag: أضِف إلى الكيس
- Text under the button: يوضع هذا في كيس Northwind Knits، وتدفع ثمنه وحده.
- Description: الوصف
- Footer: use the same Arabic footer text as the Arabic Cart page
```

## Good to know

**Sample data:** stores, prices, sizes and stock come from the demo data. The Color option is added for this design, to show a product with two options. The demo hoodie has sizes only.
