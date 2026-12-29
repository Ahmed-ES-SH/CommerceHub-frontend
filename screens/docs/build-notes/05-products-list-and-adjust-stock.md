# Build notes 5: Products list and Adjust stock

For the developer, **not for Stitch**. This is the agreed content for the states, mobile layout and Arabic text of these pages. It was first written as design prompts, so it describes screens, but no separate designs are needed.

## Menu and dialogs

```text
Create a new screen: a sheet with five small pieces for the approved Products page, each with a plain title. Dialogs are 480px wide, white, with 14px corners and a 2px #1b1a3a outline, over a dimmed page. No shadow.

1. "Row menu": the open "More" menu for the Ramen bowl. Items: Edit, View in store, Archive, Delete. "Delete" is #b42318.
2. "Archive dialog"
   Title: "Archive Ramen bowl?"
   Text: "Shoppers will no longer see it, and it is removed from carts. Past orders keep it."
   Buttons: "Archive" (#1b1a3a fill, white text) and "Cancel" (outlined)
3. "Delete dialog", for the draft Stacking planter
   Title: "Delete Stacking planter?"
   Text: "Its photos, options and stock are deleted too. This can't be undone."
   Buttons: "Delete" (#b42318 fill, white text) and "Cancel" (outlined)
4. "Cannot be deleted"
   Title: "Ramen bowl can't be deleted"
   Text: "It is part of past orders, so they need to keep it. You can archive it instead, and shoppers will no longer see it."
   Buttons: "Archive instead" (#1b1a3a fill, white text) and "Cancel" (outlined)
5. "After archiving": a #1b1a3a pill message with white text: "Archived Ramen bowl"
```

## Empty, no results, read-only

```text
Create a new screen: a sheet showing the content area of the approved Products page in three states, each with a plain title.

1. "No products yet": the title row with "Add product", and no filters or table. An area with a 2px dashed #d3d6e3 outline and 14px corners. Title: "No products yet". Text: "Add your first product with photos, a price and how many you have." Button, #ffc531: "Add product". In this state, the "Add product" button in the title row is outlined.
2. "No results": the filters and the search field with the word "lamp". The same dashed area. Title: "No products match “lamp”". Text: "Check the spelling, or search for a shorter word." Outlined button: "Clear search".
3. "Store suspended": the "Suspended" banner from this project at the top. The table shows three rows. "Add product" and every "Adjust stock" button are disabled, and the "More" menu only has "View details". Text beside "Add product": "Not available while your store is suspended."
```

## Featured on the home page (P1)

Connected to the API (plan 12). Where the brief below differs, the page does this:

- The column says "Featured", "Requested" or "Not featured", also after a rejection. A draft or archived product has a dash.
- The menu item and the dialog's button say "Request featuring". It shows for an active product that isn't featured or requested, in an open store.
- **Sent:** "Requested featuring for Ramen bowl. The CommerceHub team will review it." The list is read again.
- **Changed meanwhile:** the dialog closes with "Ramen bowl changed meanwhile. The list now shows it as it is."

```text
Create a new screen: the approved Products page with one more table column, "Home page", between Status and the actions. It shows whether a product appears on the CommerceHub home page. Keep everything else exactly the same.

- Speckled stoneware mug and Dinner plates, set of 4: badge "Featured" (star icon)
- Bud vase: badge "Waiting for approval" (clock icon)
- Wide serving bowl: badge "Not chosen" (dash icon, #5a5878)
- Ramen bowl and Pasta plates, pair: plain text "Not nominated" in #5a5878
- Draft and archived products: a dash

Below the page, show two pieces:
1. The "More" menu for the Ramen bowl with a new item, "Nominate for home page"
2. A dialog. Title: "Nominate Ramen bowl?" Text: "The CommerceHub team reviews it. If they approve it, it appears on the home page with your store's name." Buttons: "Nominate" (#ffc531) and "Cancel" (outlined)
```

## Opened from the Overview

"See all" under "Low stock" on the Overview opens this page with the products on sale, sorted by available stock, fewest first (plan 14). It doesn't choose the "Low stock" filter, which would hide the sold-out options. The sort counts all of a product's units, so a product with one sold-out option can stand far down.

## Adjust stock states

```text
Create a new screen: a sheet with five versions of the approved "Adjust stock" panel, side by side, each with a plain title.

1. "Product with options": Bud vase. Instead of one set of numbers, a small table with a row for each option. Columns: Option, In stock, Reserved, Available, Change, After.
   - Glaze: Oat. 7, 0, 7. Change: a stepper showing +5. After: 12
   - Glaze: Rust. 2, 0, 2. Change: a stepper showing 0. After: 2
   Steppers go above and below zero. Then the note field and the buttons. This panel is 640px wide.
2. "Removing too many": Ramen bowl, "Remove stock" selected, value 9. The field has a #b42318 border and a message with an icon: "You can remove up to 8. One is reserved for an order waiting for payment." "Save change" is disabled.
3. "Stock changed meanwhile": a notice above the numbers with a 2px #1b1a3a outline: "Someone just ordered this product, so the numbers changed. Check them and save again." Reserved is now 2 and Available is 7.
4. "Saving": all fields are locked, and the button shows a small spinner with "Saving…"
5. "Saved": the panel is closed. The Products row shows 14 available, with a #1b1a3a pill message: "Ramen bowl: 15 in stock"
```

## Mobile

```text
Create a mobile version of the approved Products page and Adjust stock panel, 360px wide. Show two screens side by side.

SCREEN 1, products
- The mobile top bar from this project's mobile Overview. Title "Products", then a full-width "Add product" button.
- The search field, then the filter pills in one row that scrolls sideways on its own
- Products as a list instead of a table. Each one has a 64px photo on the left. On the right: the name, then the price, then "8 available" and the status badge. Below them: "Adjust stock" and the "More" button. Thin lines between products.

SCREEN 2, adjust stock
- The panel fills the whole screen: title and close button at the top, the same content in one column, and "Save change" at full width at the bottom

Everything that can be tapped is at least 44px tall. Apart from the filter pills, nothing scrolls sideways.
```

## Arabic

```text
Create an Arabic version of the approved desktop screen with the Products page and the "Adjust stock" panel open, right-to-left. Mirror the whole layout: the side navigation and first table column move to the right, and the panel slides in from the left.

FONTS
Page and panel titles use Lalezar. All other Arabic text uses Readex Pro with line height 1.75. No letter spacing on Arabic text.

DO NOT MIRROR OR TRANSLATE
The logo, photos, product names, option names and SKU. Use Western digits. Write prices like this: 34.00 US$

ARABIC TEXT
- Frame and navigation: the same Arabic as the Arabic Overview page
- Products: المنتجات
- Add product: أضِف منتجًا
- Filters: الكل 16، معروض 14، مسودة 1، مؤرشف 1
- Search your products: ابحث في منتجاتك
- Columns: المنتج، الفئة، السعر، المتاح للبيع، الحالة
- Categories: أكواب وفناجين، أوعية وأطباق، ديكور المنزل
- Status: معروض، مسودة، مؤرشف
- Low stock: كمية قليلة
- Sold out: نفدت الكمية
- $28.00 to $52.00: من 28.00 US$ إلى 52.00 US$
- Showing 1 to 8 of 16: المعروض 1 إلى 8 من 16
- Previous, Next: السابق، التالي
- Adjust stock: عدّل المخزون
- In stock: في المخزون
- Reserved: محجوز
- Available: المتاح للبيع
- Reserved items are held for orders waiting for payment: القطع المحجوزة مخصّصة لطلبات بانتظار الدفع.
- What changed?: ما الذي تغيّر؟
- Add stock, Remove stock: إضافة، إنقاص
- How many?: كم قطعة؟
- Note (optional): ملاحظة (اختياري)
- Note example: دفعة جديدة من الفرن
- Shoppers can't see this: لا يراها المتسوّقون.
- In stock after this change: في المخزون بعد التعديل: 15
- Available to shoppers: المتاح للمتسوّقين: 14
- Save change, Cancel: احفظ التعديل، إلغاء
```

## Good to know

**For later:** "Add product" and "Edit" open the product form, which is brief 6.

**Sample data:** products, prices and available stock come from the Copper Kettle demo store. "Stacking planter" and "Footed fruit bowl" are invented, to show a draft, an archived product and a price range. The stock numbers for the Ramen bowl match order CH-000122 in brief 4, which is waiting for payment.
