# Build notes 15: Store unavailable and Page not found

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

## Which page appears when

| Address | Page |
|---|---|
| A suspended store's storefront or any of its product pages | Store unavailable |
| A store that never existed | Page not found, with the "wrong store address" text below |
| A product that doesn't exist, or is a draft or archived, in an open store | Page not found, with the "wrong product address" text below |
| Any other unknown address | Page not found |
| An order or dashboard page the person may not see | Page not found. Never say that the page exists |
| A page that fails while loading | General error |

## Store unavailable

- The API answers `404 STORE_UNAVAILABLE` and sends only the store's name and web address. It never sends the reason. Don't show one, also not to the store's owner. The owner reads it in the vendor dashboard.
- The shutter is already down when the page opens. It doesn't roll up like on a storefront.
- The store's own products, photos, description, sections and newsletter form are not shown.
- "Open on the street" shows up to six stores from the directory. With fewer than six, show what there is. With none, or if the stores didn't load, hide the whole section.
- "See every store" goes to the store directory.
- "See my orders" opens My orders. A visitor who isn't signed in goes to sign in first, then comes back to My orders. My orders is P1: hide this button until that page exists.
- The page tells search engines not to list it.
- When the store is active again, the same address shows the storefront.

**The panel "If you already shopped here"** follows these rules: paid orders stay, and the shopper can cancel one while it is paid and delivery has not started. Unpaid orders end as expired. Cart items stay, but checkout is blocked.

## Page not found: other words

The layout is the same. Only the awning text and the label in the empty space change.

| Case | Heading | Text | Label in the empty space |
|---|---|---|---|
| Any address | Page not found | Nothing stands at this address. The link may be mistyped, or the page may have moved. | No page here |
| Wrong store address | No store at this address | Nothing stands on the street here. The store may have closed, or the link may be mistyped. | No store here |
| Wrong product address | Product not found | {store} doesn't sell this product now. Look at what else is in the store. | No product here |

- The wrong store address is **already built**: `StoreNotFound.tsx`, with its text in `storefront.notFound` in both languages. Keep those words and give the page the new layout.
- For a wrong product address, the pill "Go to home page" becomes "Visit {store}".
- Searching opens the search results page with the words the shopper typed.
- The stores in the street and the featured products come from the same data as the home page. If it didn't load, hide "Featured this week" and show only the empty space across the full width.
- The home page shows product icons in its street. Keep one style in the code: use the same shopfront component on both pages.

**Technical:** nothing handles an unknown address today. `app/[locale]` is the root layout, so there is no page above it that can catch one. The Next.js docs describe two ways: the experimental `global-not-found` file, or a catch-all route under `[locale]` that calls `notFound()`. The second keeps the header, footer and language. Read the `not-found` guide in `node_modules/next/dist/docs/` first.

## General error

The same layout as Page not found, with these differences:

- Heading: "This page didn't load"
- Text: "Something went wrong on our side. Try again, or come back in a few minutes."
- In place of the search field: a #ffc531 pill "Try again" and the white outlined pill "Go to home page"
- The empty space in the street becomes a shopfront with its shutter half down and the label "This one didn't open"
- The street uses fixed names and colors, not data from the API. "Featured this week" is hidden, because its data may be what failed.
- "Looking for something of yours?" stays.

**Trying again:** the button says "Trying again…" and can't be pressed twice. If it fails again, the page stays and a message says "It still didn't load. Try again in a few minutes."

Never show the technical message or the error number. Write them to the log.

**API down** (plan 16, on `feat/final-check`, 2027-01-01): a page that was built before stays up. A store or product page that was never built shows this page. `/stores` and `/search` keep their frame and say that they didn't load.

## Mobile

- **Store unavailable:** one column: awning text, "See every store" at full width, the closed shop with a 200px shutter, the stores as 66px strips with a "Visit" button, then the dark panel with its three parts one below the other
- **Page not found:** one column: heading, search field with its button under it, "Go to home page", then the street as strips, with the empty space as the fourth strip. Featured products are in two columns.
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout, including the order of the shopfronts: the first store stands on the right. The shutter, the awning stripes and the photos don't mirror. Store and product names keep their own script and typeface. Use Western digits. Write prices like this: 64.00 US$

| English | Arabic |
|---|---|
| {store} is unavailable right now | متجر {store} غير متاح حاليًا |
| You can't visit or buy from this store at the moment. The other stores on the street are open. | لا يمكنك زيارة هذا المتجر أو الشراء منه في الوقت الحالي. بقية متاجر الشارع مفتوحة. |
| See every store | اعرض كل المتاجر |
| Store unavailable | المتجر غير متاح |
| Open on the street | مفتوح في الشارع |
| Six stores you can visit now. | ستة متاجر يمكنك زيارتها الآن. |
| Visit {store} | زُر {store} |
| If you already shopped here | إن كنت قد تسوّقت من هنا |
| You paid for an order | دفعت ثمن طلب |
| You can still follow its delivery. If the store hasn't started on it, you can cancel it for a full refund. | ما زال بإمكانك متابعة توصيله. وإن لم يبدأ المتجر تجهيزه، يمكنك إلغاؤه واسترداد المبلغ كاملًا. |
| You didn't finish paying | لم تُكمل الدفع |
| That order has ended, and you weren't charged. | انتهى ذلك الطلب، ولم يُخصم منك أي مبلغ. |
| Its items are in your cart | منتجاته في سلتك |
| They stay there, but you can't check them out while the store is unavailable. | تبقى في مكانها، لكن لا يمكنك دفع ثمنها ما دام المتجر غير متاح. |
| See my orders | اعرض طلباتي |
| Page not found | الصفحة غير موجودة |
| Nothing stands at this address. The link may be mistyped, or the page may have moved. | لا شيء في هذا العنوان. ربما في الرابط خطأ، أو انتقلت الصفحة إلى مكان آخر. |
| Search all stores | ابحث في كل المتاجر |
| Go to home page | اذهب إلى الصفحة الرئيسية |
| No page here | لا صفحة هنا |
| No store here, No product here | لا متجر هنا، لا منتج هنا |
| Product not found | المنتج غير موجود |
| {store} doesn't sell this product now. Look at what else is in the store. | لا يبيع {store} هذا المنتج الآن. شاهد ما يعرضه المتجر أيضًا. |
| These stores are open. Pick a front to visit one. | هذه المتاجر مفتوحة. اختر واجهة لتزورها. |
| Featured this week | مختارات هذا الأسبوع |
| Looking for something of yours? | هل تبحث عن شيء يخصّك؟ |
| An order | طلب |
| Sign in to see every order you placed, from any store. | سجّل الدخول لترى كل طلباتك، من أي متجر. |
| Your cart | سلتك |
| Your bags are where you left them. | أكياسك حيث تركتها. |
| Go to cart | اذهب إلى السلة |
| This page didn't load | لم تُحمَّل هذه الصفحة |
| Something went wrong on our side. Try again, or come back in a few minutes. | حدث خطأ من جهتنا. حاول مرة أخرى، أو عُد بعد بضع دقائق. |
| Try again, Trying again… | حاول مرة أخرى، جارٍ المحاولة… |
| It still didn't load. Try again in a few minutes. | لم تُحمَّل بعد. حاول مرة أخرى بعد بضع دقائق. |
| This one didn't open | هذه الواجهة لم تُفتح |

The wrong store address already has its Arabic text in `app/translations/ar/storefront.json`.

## Good to know

**Sample data:** the six open stores and their products come from the demo data. Rusty Spoke is invented for the admin pages.

**Needs a change in the API:**

- **The closed shop's look.** For an unavailable store, the API sends only the name and web address, not its color or typeface. This design needs both. Until they are sent, use a #1b1a3a band, a dark grey-blue shutter and the name in Familjen Grotesk.
- **Product pages of an unavailable store.** The API contract lists a plain "not found" for them. To show the right page, it must answer `STORE_UNAVAILABLE` there too.
- **Stores that were never approved.** The same API answer covers every store that can't sell, so a waiting or rejected store also gets this page. The PRD describes the page for suspended stores only. This design uses the same page for all of them, because its text gives no reason.

**Not in the PRD:** the panel "If you already shopped here", the search field and featured products on Page not found, and the general error page, which comes from the screens brief.

**The picture `public/auth/404-page.png`** is in the project but no page uses it. This design takes only its idea, because the picture shows a number and shop names in English that aren't our stores.
