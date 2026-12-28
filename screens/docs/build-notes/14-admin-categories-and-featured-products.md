# Build notes 14: Admin categories and Featured products

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

Both pages use the admin frame and the demo mode rules from build notes 10.

Both are connected to the API. Featured products was connected by plan 12 (built, not merged yet), and its `?mock=` review states are gone.

## Categories: the rules

- There are two levels: a main category, and the categories inside it. Sellers can only put products in the second level.
- Both names are required, 100 characters at most each. Shoppers see the one for their language, on the store directory filter, on a store's product filter and in the seller's product form.
- The number beside a category counts the products on sale in it. A main category shows the sum of the categories inside it.
- Photos are fixed pictures for the six main categories, chosen in the code. A new main category gets the #dfe3ff band without a photo.
- On the English page the English name comes first. On the Arabic page the Arabic name comes first, and the English name moves to the other end.
- Set `lang="ar" dir="rtl"` on every Arabic name on the English page, and `lang="en" dir="ltr"` on every English name on the Arabic page, including the two fields.

## Adding and editing

- The form opens empty. "Goes inside" starts on "Nothing, make it a main category", followed by the main categories.
- The preview shows the names while the admin types. It uses the other categories inside the chosen main category. For a new main category, it shows the main categories instead.
- The new name appears in a store's filter only after a seller uses the category for a product.
- "Edit" fills the same panel and moves the focus to it. The title becomes "Edit Garden tools", and the buttons "Save changes" and "Cancel".
- When a main category is edited, "Goes inside" is disabled: "Garden has categories inside it, so it can't go inside another one." Without any inside it, the dropdown works.
- Messages: "Category added" and "Category saved"
- **Deleting or hiding** is only in the edit panel, as a text button under the other buttons:

| Case | Button | Question |
|---|---|---|
| No product uses it and nothing is inside it | Delete category | "Delete Garden tools?" "This can't be undone." Buttons: "Delete category" (#b42318 fill, white text), "Keep category" |
| Products use it, or it has categories inside | Hide category | "Hide Garden tools?" "Sellers can't choose it for new products. Products that already use it stay on sale." Buttons: "Hide category", "Keep it" |
| It is hidden | Show category | None. It works at once |

- A hidden category stays in the list in #5a5878, with a white "Hidden" badge.
- If the admin opens another category with unsaved changes: "Discard your changes?" Text: "The changes to Garden tools aren't saved." Buttons: "Discard", "Keep editing"

## Category form errors

Next to the field, and the typed values stay.

| Problem | Text |
|---|---|
| No English name | Enter the English name. |
| No Arabic name | Enter the Arabic name. |
| The Arabic name has no Arabic letters | Write this name in Arabic. |
| Too long | Use at most 100 characters. |
| Name already used in the same place | Garden already has a category called “Garden tools”. Use a different name. |
| Third level | Categories have two levels at most. Choose a main category. |
| A second-level category with products becomes a main category | Garden tools has 5 products, so it can't become a main category. Products belong to the second level. |
| Not saved | The category wasn't saved. Try again. |

## Categories: other states

- **No categories yet:** the form stays, and the list says: "No categories yet. Sellers can't add products until there is a main category with one category inside it."
- **A main category with nothing inside:** "Nothing inside yet. Sellers can't use this category until you add one." Button: "Add a category here", which chooses it in the form.
- **Could not load:** "Categories didn't load. Try again." Button: "Try again"

## Featured products: the rules

- A product is in one of four states. The seller's Products page in brief 5 uses the same words.

| In the database | Seller sees | On this page |
|---|---|---|
| `none` | Not featured | Only in the search, with "Feature" |
| `nominated` | Requested | "Nominated by sellers", oldest first. In the search: "Approve" |
| `approved` | Featured | "Featured now", newest first. In the search: the badge "Featured" |
| `rejected` | Not featured | Only in the search, with "Feature" |

- "Next to decide" shows the oldest nomination, and the panel beside it the next three. With more than four, add the link "See all 9" under them, which opens the full list in the same row style. The counts are the server's. It sends the 20 oldest requests, so above 20 the open list says "Showing the 20 oldest."
- The order on the home page is the order in which products were featured, newest first. There is no manual order.
- The home page shows 12 products at most. Above 12, say under the title "Featured now": "The home page shows the newest 12." Mark the others "Not shown right now".
- The search looks in the names of products that are on sale in active stores. It starts after 2 letters. It is in a dialog, and the word isn't kept in the page address. It shows the server's pages of 20 with the server's count, then "Show more".
- Only a product on sale can be requested, approved or featured. A request whose product goes off sale leaves the nominations and comes back when the product is on sale again.
- A product without a price (an archived one with no active option) shows none.
- A product with several prices shows "from" and its lowest price. A reduced price is shown alone, without the old price.
- When a store is suspended or a product is archived, the product leaves the home page. Keep it under "Featured now" with the reason instead of the date: "Hidden, the store is suspended", "Hidden, the store isn't open", "Hidden, the product is a draft" or "Hidden, the product is archived".

## Featured products: actions

| Button | What happens | Message |
|---|---|---|
| Approve | At once. The product moves to "Featured now", and the next nomination takes its place | Bud vase is now featured |
| Feature | At once. The pill becomes the badge "Featured" | Celadon tea mug is now featured |
| Reject | Asks first | Nomination rejected |
| Remove | Asks first | Merino hoodie is no longer featured |

**Reject:**

- Title: "Reject Bud vase?"
- Text: "It won't appear on the home page. Copper Kettle sees “Not featured” beside it and can nominate it again."
- Buttons: "Reject", "Go back"

**Remove:**

- Title: "Remove Merino hoodie from the home page?"
- Text: "It stays on sale in Northwind Knits. You can feature it again at any time."
- Buttons: "Remove", "Go back"

**Waiting for the answer:** the button or dialog stays busy until the server's new lists are there. Then the message shows.

**The product changed meanwhile** (another admin decided, it went off sale, or an earlier answer was lost): "This product changed meanwhile. The page now shows it as it is." The lists are read again.

- **Deleted by the seller:** "The seller deleted this product."
- **No usable answer:** "We couldn't confirm the change. Check the lists."

## Featured products: other states

- **No nominations:** the two panels become one #1b1a3a panel. Title: "No nominations waiting". Text: "Sellers nominate products from their Products page. You can still feature any product below." Then "Feature any product" has the marigold button: "Search".
- **One nomination:** "Next to decide" fills the whole row.
- **Nothing featured:** "Nothing is featured yet. Approve a nomination, or feature a product below." The home page must then hide its "Featured this week" section. Today it would show the text for an empty search.
- **Before a search:** only the search field, with "Search by product name" inside it
- **No results:** "No product on sale matches “lamp”. Check the spelling, or try a shorter word."
- **Could not load:** "Featured products didn't load. Try again." Button: "Try again"
- **The search fails:** "The search didn't work." Button: "Try again". The page stays.

## Mobile

- **Categories:** one column: the form, the preview, then the six panels. In each row the English name is above the Arabic name, with the number and "Edit" at the end.
- **Featured products:** one column: next to decide, the other nominations, featured now in two columns, then the search. "Approve" and "Reject" sit side by side under each nomination.
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout. Product and store names keep their own script. Use Western digits. Write prices like this: 22.00 US$

The second-level names below are the ones already in `app/translations/ar/storefront.json`. The six main names are new.

| English | Arabic |
|---|---|
| Clothing | ملابس |
| Knitwear, Hats and scarves, Socks and gloves | ملابس صوفية، قبعات وأوشحة، جوارب وقفازات |
| Food and drink | مأكولات ومشروبات |
| Tea, Teaware | شاي، أدوات الشاي |
| Home and kitchen | المنزل والمطبخ |
| Mugs and cups, Bowls and plates, Home decor | أكواب وفناجين، أوعية وأطباق، ديكور المنزل |
| Stationery | قرطاسية |
| Notebooks, Pens and pencils, Desk | دفاتر، أقلام، لوازم المكتب |
| Electronics | إلكترونيات |
| Cables and chargers, Desk tech, Audio | كابلات وشواحن، تقنيات المكتب، صوتيات |
| Garden | الحديقة |
| Houseplants, Garden tools | نباتات منزلية، أدوات الحديقة |
| Categories | الفئات |
| Shared by every store, in two levels | مشتركة بين كل المتاجر، على مستويين |
| 6 main categories, 16 inside them | 6 فئات رئيسية، 16 فئة داخلها |
| Add a category | إضافة فئة |
| English name, Arabic name | الاسم بالإنجليزية، الاسم بالعربية |
| Goes inside | داخل الفئة |
| Nothing, make it a main category | بلا، اجعلها فئة رئيسية |
| Only main categories are listed, because categories have two levels at most. | تظهر هنا الفئات الرئيسية فقط، لأن الفئات على مستويين كحد أقصى. |
| Add category, Clear | أضِف الفئة، امسح |
| What shoppers will see | ما سيراه المتسوّقون |
| In English, In Arabic | بالإنجليزية، بالعربية |
| All categories | كل الفئات |
| Edit, Save changes | عدّل، احفظ التغييرات |
| Featured products | المنتجات المميّزة |
| What shoppers see first on the home page. Prices are before tax. | أول ما يراه المتسوّقون في الصفحة الرئيسية. الأسعار قبل الضريبة. |
| Nominated by sellers | رشّحها البائعون |
| Next to decide | القرار التالي |
| 3 more waiting | 3 منتجات أخرى بالانتظار |
| Nominated Dec 9 | رُشّح في 9 ديسمبر |
| Approve, Reject | اقبل، ارفض |
| Featured now | المعروضة الآن |
| 8 products, newest first | 8 منتجات، الأحدث أولًا |
| Since Dec 11 | منذ 11 ديسمبر |
| from $12.00 | من 12.00 US$ |
| Remove | أزِل |
| Feature any product | ميّز أي منتج |
| Search, 6 products match | ابحث، 6 منتجات مطابقة |
| Feature, Featured | ميّز، مميّز |
| No nominations waiting | لا ترشيحات بالانتظار |

## Good to know

**Examples:** the category tree, the products and their prices in these notes come from the demo stores. The numbers of products are counted from the six active stores, 73 in total. "Pots and planters" is only an example in the form. The Bud vase is the product Karim nominated in build notes 5. The pages show the real records.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **An unused category can be deleted, and the others can be hidden.** The PRD lets admins manage categories, and the planned API has both actions. The buttons are only in the edit panel, so the page design doesn't change.
- **New categories go to the end.** The API stores an order, and the page follows it. There is no button to change it.
- **Rejecting a nomination needs no reason.** The PRD and the database have no field for it.

**Needed from the API:**

- The Arabic name. The backend still has one name per category, and the PRD asks for two.
- The web address of a category, which the API requires. Make it from the English name (`pots-and-planters`) and don't show it. When the name changes later, keep the old address, so shared links keep working.
- The number of products in each category
- A way to find any product by name for "Feature any product". Plan 12 added it (`GET /api/admin/products`).

**Suggestions that aren't in the PRD:**

- **Remove.** The PRD describes how a product becomes featured, but not how it stops. The planned API has this action. Without it, the list only grows.
- The preview in English and Arabic, the numbers of products, the category photos and the large "Next to decide" panel
