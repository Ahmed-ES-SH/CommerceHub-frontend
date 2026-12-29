# Build notes 4: Vendor dashboard frame and Overview

For the developer, **not for Stitch**. This is the agreed content for the states, mobile layout and Arabic text of these pages. It was first written as design prompts, so it describes screens, but no separate designs are needed.

## The Overview as connected (plan 14, built, not merged yet)

Where the prompts below differ, the page does this. It has no `?mock=` states.

- **Date:** today's, in the seller's time zone.
- **A failed read** shows "Your store didn't load." and never $0.00 or an empty list. The numbers fail on their own: "Your store's numbers didn't load.", and the orders by status stay.
- **Attention line:** "You have 2 orders ready to prepare.", with "See order". Without such an order there is no line.
- **Get your store ready:** only for a store that is waiting or rejected, and gone once every step is done. The third step is "Build your store page". It is done once the seller publishes a page of their own; publishing the default page unchanged leaves it open.
- **Your store in numbers:** hidden for a store that never had an order. A store with products but no order therefore doesn't see "Low stock".
  - "Revenue, last 30 days": "What customers paid for confirmed orders, before the platform fee." Without a sale: "No sales in the last 30 days."
  - "Orders by status": each row opens Orders filtered by it.
  - "Best sellers": 3, of the last 30 days. Each opens the product's form.
  - "Low stock": 3 products on sale with 0 to 5 units available in their scarcest option. Each opens the product's form. None: "Nothing is running low."
  - "See all" opens the products on sale, fewest units first, not the "Low stock" filter, which would hide the sold-out ones.
- **Recent orders:** 5. An order number opens the order.

## Status badges

```text
Create a new screen: a reference sheet of all the status badges in this project, in three titled rows. Use one badge style: a small pill with a white fill, a 1.5px outline, a small icon and a label in sentence case, 28px tall. Icons must differ in shape, so the badges work without color.

1. "Order status": Waiting for payment (clock), Confirmed (check), Expired (empty hourglass), Cancelled (cross)
2. "Payment": Unpaid (empty circle), Paid (filled circle with a check), Failed (exclamation mark), Refund in progress (turning arrow with dots), Refunded (turning arrow), Refund failed (exclamation mark)
3. "Delivery": Not started (empty circle), Processing (half-filled circle), Shipped (truck), Delivered (box with a check)

Colors: "Failed" and "Refund failed" use #b42318 for the outline, icon and label. Finished or inactive ones (Expired, Cancelled, Refunded) use #5a5878. All the others use #1b1a3a. Do not use green, yellow or blue.

Below, show the five orders from the Overview table again with these final badges.
```

## Store status banners

```text
Create a new screen: a sheet showing how the dashboard tells the seller about the store's status. Show the top part of the Overview page three times, one above the other, each with a plain title. The banner sits at the top of the content area, above the page title, and appears on every vendor page.

Banner style: white fill, 2px outline, 14px corners, an icon, a bold title, one or two lines of text and at most one button. No shadow.

1. "Waiting for review". Outline #1b1a3a.
   Title: "Your store is waiting for review"
   Text: "We're checking it before it opens. You can add products now. Shoppers will see your store once it is approved."
   No button. "View store" in the top bar is off.
2. "Rejected". Outline #b42318.
   Title: "Your store wasn't approved"
   Text: "Reason: The description doesn't say what you sell. Please add a few words about your products."
   Button, #ffc531: "Fix and resend". "Add product" becomes an outlined button.
3. "Suspended". Outline #b42318.
   Title: "Your store is suspended"
   Text: "Reason: Several orders were not shipped. Shoppers can't see your store. You can still update delivery on existing orders. Everything else is read-only."
   No button. "Add product" is disabled, with this text next to it: "Not available while your store is suspended."
```

## Brand new store

```text
Create a new screen: the Overview page of a brand new store with no data. Use the same frame, with the "Waiting for review" banner at the top.

1. Title "Overview", with the #ffc531 button "Add product"
2. Section "Get your store ready", a list of three steps with thin lines between them. Each has an empty circle, a title, one line of text and an outlined button:
   - "Add your logo". "Without one, shoppers see your store's initials." Button: "Add logo"
   - "Add your first product". "Include photos, a price and how many you have." Button: "Add product"
   - "Build your landing page". "Choose the sections shoppers see first." Button: "Start"
   Show "Add your logo" as done: a filled circle with a check, and no button.
3. Section "Balance": Available $0.00 and Pending $0.00. Text: "Each sale is added here, minus the 5% platform fee. It stays on hold for 7 days."
4. Section "Recent orders": an area with a 2px dashed #d3d6e3 outline and 14px corners. Title: "No orders yet". Text: "Orders appear here as soon as someone buys from you."

Do not add illustrations of people, or a progress percentage.
```

## With sales stats (P1)

```text
Create a new screen: the approved Overview page with a new section, "Your store in numbers", placed between "Balance" and "Recent orders". Keep everything else exactly the same.

The section has four parts in a row of equal columns, separated by thin vertical #d3d6e3 lines, without boxes:
1. "Revenue, last 30 days": $2,940.50 as a large figure. Small text: "Order totals, minus refunds."
2. "Orders by status": Waiting for payment 1, Confirmed 28, Expired 3, Cancelled 2
3. "Best sellers": Speckled stoneware mug, 18 sold. Ramen bowl, 11 sold. Dinner plates, set of 4, 7 sold.
4. "Low stock": Pasta plates, pair, sold out. Bud vase, Rust, 2 left. Wide serving bowl, 3 left. Text link: "See all"

"Sold out" uses #b42318 with an icon. Do not add charts, trend arrows or comparisons with earlier periods.
```

## Mobile

```text
Create a mobile version of the approved Overview page (without the numbers section), 360px wide. Show two screens side by side.

SCREEN 1, the page
- Top bar: a menu button, the store name "Copper Kettle", and the Account button
- Title "Overview", then a full-width "Add product" button
- The attention line
- Balance: the two figures stacked
- Recent orders as a list instead of a table. Each order shows the number and date on the first line, with the total at the end. The customer is on the second line. Below are the three badges, each with a small label in front: Order, Payment, Delivery. Badges wrap when needed. Thin lines between orders.

SCREEN 2, the menu open
- A panel from the start side with all eight navigation items, the current one highlighted, then "View store" and the language switch. A close button at the top.

Everything that can be tapped is at least 44px tall. Nothing scrolls sideways. Do not add a bottom tab bar.
```

## Arabic

```text
Create an Arabic version of the approved desktop Overview page (without the numbers section), right-to-left. Mirror the whole layout: the side navigation moves to the right, the first table column is on the right, and money is aligned on the left.

FONTS
The page title uses Lalezar. All other Arabic text uses Readex Pro with line height 1.75. No letter spacing on Arabic text.

DO NOT MIRROR OR TRANSLATE
The logo, the store name, order numbers and customer names. Use Western digits. Write prices like this: 113.04 US$

ARABIC TEXT
- View store: اعرض المتجر
- Account: حسابي
- Navigation: نظرة عامة، المنتجات، الطلبات، الرصيد، صفحة المتجر، قسائم الخصم، المشتركون، إعدادات المتجر
- Add product: أضِف منتجًا
- Attention line: لديك طلب واحد جاهز للتجهيز.
- See order: اعرض الطلب
- Balance: الرصيد
- Available: المتاح
- Ready to be paid out: جاهز لصرفه لك.
- Pending: المعلّق
- Pending text: يبقى معلّقًا 7 أيام بعد كل عملية بيع. يصبح 93.48 US$ متاحًا في 16 ديسمبر.
- See balance: اعرض الرصيد
- Recent orders: أحدث الطلبات
- See all orders: اعرض كل الطلبات
- Columns: الطلب، التاريخ، العميل، الإجمالي، حالة الطلب، الدفع، التوصيل
- Dates: 12 ديسمبر، 11 ديسمبر، 9 ديسمبر، 7 ديسمبر
- Order status: بانتظار الدفع، مؤكّد، ملغى
- Payment: غير مدفوع، مدفوع، مُسترد
- Delivery: لم يبدأ، قيد التجهيز، تم الشحن
```

**Other Arabic statuses:** Expired منتهٍ، Failed فشل الدفع، Refund in progress الاسترداد جارٍ، Refund failed فشل الاسترداد، Delivered تم التوصيل.

## Good to know

**For later:** Landing page, Coupons and Subscribers are P1. Their navigation items, and the "Build your landing page" step, can be hidden in the first release. A negative balance is designed in brief 9 (Balance), and the Overview follows it.
