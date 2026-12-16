# CommerceHub UI/UX audit — index

Live site: https://commerce-hub-frontend-smoky.vercel.app · Checked 2026-12-15 · 42 pages, `/en` and `/ar`, at 1440×900 and 500×900.

- **How it was done:** Impeccable `critique` (Nielsen 10 heuristics, /40) + `audit` (5 technical dimensions, /20), judged against `DESIGN.md` and your two rules. Details and limits in [`METHOD.md`](METHOD.md).
- **Your rules:** **R1** little empty white space while staying simple; **R2** icons only for simple items, photos on product and store cards. Where they clash with DESIGN.md (112px section gaps, type-only store directory), your rules win.
- **Not run:** Impeccable's detector script (needs your go-ahead, and the audit workspace can't reach the Vercel host). True phone widths below 500px (browser minimum).
- **Signed in for 4 pages:** My orders, Order details (shopper), Account settings and Open your store redirect to sign-in on the live site, although SITE-PATHS.md says they open on sample data. They were audited on 2026-12-16 signed in with the site's own demo shopper; nothing was saved or submitted. Each file also notes what a signed-out visitor sees.

## Cross-site issues, ranked

| # | Sev | Issue | Rule | Where | Fix |
|---|---|---|---|---|---|
| 1 | P1 | **Stores never show a photo.** Store rows, store cards and store tiles are a name in the store face, a category line icon or a two-letter initials tile (often repeated: LL, CK, BB, PP ×2). Root cause: **neither Open your store nor Store settings has a store photo field**, only a logo slot. | R2, H6 | Open your store, Home directory & closed fronts, All stores, Search fronts, Cart "More fronts", Unsubscribe error state, vendor Store settings/Theme, admin Overview/Stores/Store details/Orders/Payouts/Users/Featured | Add `coverImage` to the store model and a "Store photo" uploader in Open your store and Store settings (required before review). Render it with `next/image` (`rounded-[14px] object-cover`, 96×72 desktop / 64×64 phone) at the start of every store row/card; keep the name in the store face; use initials only as a fallback, never as the default. |
| 2 | P1 | **Tall chrome and stretched panels leave empty bands.** Display-size page titles (~120px header) on every dashboard page; 112px gaps and display headings on website sections; the awning on inner pages (cart, checkout, payment result, unsubscribe); side-by-side panels stretched to equal height with content pushed to the bottom (~100–250px empty). | R1, H8 | Nearly every page; worst: Home cart section, Product details buy box, Storefront, Create account, Landing page builder (~850px), Add coupon preview (~640px), vendor Order details, Balance, admin Overview, Store details, Payouts | Section rhythm `space-y-16` (≈64px) desktop / `space-y-12` phone; dashboard page titles at the Title/Headline-small step (`text-2xl`), not display; on inner website pages shrink the awning to the 4px awning edge plus a compact heading; add `items-start` (or `self-start`) to two-column grids so panels don't stretch; put stat tiles in one dense row (`grid-cols-4 gap-3`, no icon circles). |
| 3 | P1 | **The language switch drops the query string.** Switching EN/عربي loses `?token`, `?order`, `?next`, unsubscribe parameters and filters, so Set a new password, Payment result and Unsubscribe break into error pages. | H3, Equal Languages | Shared header language links; seen on Stores, Search, Sign in, Set a new password, Payment result, Unsubscribe | Build the other-locale link from `usePathname()` + `useSearchParams()` (`/${other}${rest}?${searchParams}`) instead of the locale root; render it client-side so it is correct before hydration ends. |
| 4 | P1 | **Arabic mixed-direction text and formats are uneven.** Vendor money reads "$US 20.00" / sign at the end; English vendor text inherits RTL (full stop jumps to the start, descriptions cut at the wrong end); order numbers and coupon codes break; dates numeric on most admin pages but «9 ديسمبر» on others; demo shopfront signs painted in English. | Equal Languages, Arabic rules | Storefront, vendor Overview/Orders/Coupons/Edit coupon, admin lists, Sign in illustration | One `formatMoney(locale)` / `formatDate(locale)` helper (`Intl.NumberFormat(locale,{style:'currency',currency:'USD',numberingSystem:'latn'})`) used everywhere; wrap every vendor string, product name, order number and code in `<bdi>` or `dir="auto"`; translate the sign illustration. |
| 5 | P1 | **Dashboards lack operator tools and a consistent save model.** No search, sort, date range or bulk actions; paging is "Next" only; tables and filters look different from page to page; four save models (auto-save on live data with no undo on Edit coupon, Theme, Settings; drafts + Publish in the builder; explicit Save bars elsewhere); confirm steps for Resolve, Suspend, Record payout, Cancel and refund unverified or missing. | H3, H4, H5, H7 | All vendor and admin list pages; Edit coupon, Store theme, Store settings; admin Alerts, Store details, Payouts, Order details | One shared `DataTable` (search, sortable headers, date range, page numbers, row selection) for every list; one save model: explicit Save + "Unsaved changes" bar, or auto-save with a visible status at the top and Undo; confirm dialogs naming the store/amount for every destructive or money action, styled with Error Brick. |
| 6 | P1 | **Access and privacy gaps.** The public dashboards show "Sign in" beside the store name; shopper pages and Open your store need sign-in (unlike the rest); checkout has no guest path and the address form shows before the sign-in gate; Payment result shows a buyer's name and street address to anyone with the order number, and opening it emptied a bag from the cart. | H1, H5, privacy | Dashboard top bars, Checkout, Payment result, shopper pages | Hide "Sign in" in dashboard bars while the demo is public; ask for sign-in (or offer guest checkout) before the address form; show only the first name and city on the return page unless the viewer owns the order; don't mutate the cart from a GET of the return URL. |
| 7 | P2 | **Weak or doubled accessible names.** Every cart "Remove" has the same name; form fields are read twice; chip counts glued to labels; hidden "No “” here" labels on the street; digit boxes at ~1.4:1 border contrast. | WCAG 1.3.1, 2.4.6, 1.4.11 | Cart, vendor forms, Home/Search street, Verify email | Add the item to each name (`aria-label={t('remove', {name})}`), drop duplicated `aria-label` where a `<label>` exists, render empty-search shutter labels only when there's a term, use Kerb Line → Dusk Ink borders on digit boxes (≥3:1). |
| 8 | P2 | **Icons used as decoration where photos belong.** Icon circles on stat tiles, an envelope on every subscriber row, category line icons in the Store theme shop window, a receipt icon for two named products in Balance; Best sellers and Low stock without product photos. | R2, H8 | Vendor Overview, Products, Orders, Subscribers, Store theme, Balance | Drop the icon circles; show the 40px product photo for every named product; keep icons only for statuses and simple facts. |

## Pages

Design = Impeccable critique (/40, or renormalised when a heuristic is n/a) · Audit = Impeccable audit (/20).

### Website (public)
| Page | Design | Audit | R1 | R2 | Top 3 issues |
|---|---|---|---|---|---|
| [Home](website/home.md) | 23/32 Good | 16/20 | Fail | Partial | 112px gaps; empty cart section leaves ~400px blank; store directory has no photos |
| [All stores](website/stores.md) | 24/36 Acceptable | 16/20 | Partial | Fail | Store rows have no photo; empty middle column per row and band before footer; category chips stay English on /ar |
| [Search](website/search.md) | 29/40 Good | 15/20 | Partial | Partial | Street graphic fills the first screen, results below the fold; no-results and empty-query pages mostly empty; no sort or filter |
| [Storefront](website/storefront.md) | 28/40 Good | 15/20 | Fail | Partial | Product grid starts ~3,000px down; 700px banner photo; Arabic punctuation breaks in vendor text |
| [Product details](website/product-details.md) | 24/36 Acceptable | 14/20 | Fail | Pass | ~250px empty in the buy box; gallery photo 2 has the wrong alt text; price and Add below the fold on phones, no sticky bar |
| [Cart](website/cart.md) | 27/36 Good | 16/20 | Fail | Partial | One-item bag takes ~380px (≈900px on phone); no overall summary or marigold next step; every "Remove" has the same name |
| [Checkout](website/checkout.md) | 25/36 Acceptable | 17/20 | Partial | Pass | Address form before the sign-in gate, no guest checkout; total and action below the fold; tall awning and drawn bag |
| [Payment result](website/payment-result.md) | 27/40 Acceptable | 16/20 | Partial | Pass | No failed/pending state; opening it removed a bag from the cart; buyer name and address visible from the order number |
| [Unsubscribe](website/unsubscribe.md) | 33/40 Good | 17/20 | Partial | Pass | Language switch breaks the link; ~100px empty in the action panel; email breaks mid-word |

### Sign in and account access
| Page | Design | Audit | R1 | R2 | Top 3 issues |
|---|---|---|---|---|---|
| [Sign in](auth/sign-in.md) | 31/40 Good | 15/20 | Pass (desktop) / Partial (phone) | Pass | Illustration's signs are English on /ar and aren't the real stores; no reason shown after a redirect and switch drops `next`; form starts ~690px down at 500px |
| [Create account](auth/create-account.md) | 28/40 Good | 16/20 | Fail | Pass | 300–600px empty beside the side panel; submit below the first screen; phone preview sits under the submit button |
| [Forgot password](auth/forgot-password.md) | 27/40 Acceptable | 16/20 | Partial | Pass | No live status area for "link sent"/errors; heading and intro repeat; ~110px empty before footer |
| [Set a new password](auth/set-new-password.md) | 33/40 Good | 17/20 | Partial | Pass | Language switch drops the token; unnamed hidden email field; doubled heading |
| [Verify email](auth/verify-email.md) | 27/40 Acceptable | 16/20 | Partial | Pass | Doesn't show which email got the code; digit-box borders ~1.4:1; boxes run right-to-left on /ar |

### User dashboard (shopper)
| Page | Design | Audit | R1 | R2 | Top 3 issues |
|---|---|---|---|---|---|
| [My orders](user/my-orders.md) | 23/32 Good | 16/20 | Partial | Pass | ~450px order cards, two per screen; no search or filter; no "Buy again"; Arabic product lists break direction |
| [Order details](user/order-details.md) | 25/36 Acceptable | 15/20 | Fail | Partial | Header and tracker fill the first screen; store shown as a drawing with its name cut; status shown 3 times, no buy again or receipt |
| [Account settings](user/account-settings.md) | 24/36 Acceptable | 15/20 | Partial | Pass | Language choice follows the page address, not a saved setting; locked fields look editable; no addresses or email preferences |

### Vendor dashboard
| Page | Design | Audit | R1 | R2 | Top 3 issues |
|---|---|---|---|---|---|
| [Overview](vendor/overview.md) | 23/36 Acceptable | 15/20 | Partial | Partial | Best sellers and Low stock without photos; Arabic money "$US 20.00"; tall banner and look-alike status pills |
| [Open your store](vendor/open-your-store.md) | 27/36 Good | 16/20 | Partial | Fail | No store photo field (root of issue 1); Arabic names become unreadable permanent web addresses; ~300px empty preview panel |
| [Products](vendor/products.md) | 23/36 Acceptable | 14/20 | Partial / Fail (phone) | Pass | Stat cards push the first product to ~880px on phone; icon-circle tiles; no sort or bulk actions |
| [Add product](vendor/add-product.md) | 27/40 Acceptable | 14/20 | Partial | Partial | Photos section third and below the fold; no required markers, misaligned price inputs; broken back button, 130px phone save bar |
| [Edit product](vendor/edit-product.md) | 28/40 Good | 13/20 | Partial | Pass | "Add photos" first on phone; alt text "Photo 1"; product name isn't the h1 |
| [Orders](vendor/orders.md) | 21/32 Acceptable | 15/20 | Partial | Pass | Tall top panels with icon circles; no search, sort, date range or export; differs from Products' table |
| [Order details](vendor/order-details.md) | 25/36 Acceptable | 15/20 | Fail | Pass | ~170px empty in the money cards; tall delivery stepper; floating button covers content on phone |
| [Balance](vendor/balance.md) | 21/32 Acceptable | 15/20 | Partial | Partial | ~100px empty band in Available; pending bar told apart by shade only; no date range/export, icon instead of product photos |
| [Coupons](vendor/coupons.md) | 26/36 Good | 14/20 | Partial / Fail (phone) | Pass | Codes break mid-word in Arabic; "Turn off" offered on expired coupons; first coupon ~960px down on phone |
| [Add coupon](vendor/add-coupon.md) | 30/40 Good | 14/20 | Fail | Pass | ~640px dark preview with one sentence; preview repeats an invalid code; two-row phone save bar |
| [Edit coupon](vendor/edit-coupon.md) | 23/36 Acceptable | 13/20 | Partial | Pass | Auto-saves a live coupon with no Save or undo; fields read twice; quantity jumps in Arabic |
| [Subscribers](vendor/subscribers.md) | 23/32 Good | 14/20 | Partial / Fail (phone) | Partial | No remove or unsubscribed view; preview marked as an image contains a working form; big count card and envelope icons |
| [Landing page builder](vendor/landing-page-builder.md) | 22/36 Acceptable | 14/20 | Fail | Pass | ~850px empty beside the editor, 380px preview; 70–80px display titles; preview links and Add buttons are live |
| [Store theme](vendor/store-theme.md) | 26/36 Good | 14/20 | Partial | Partial | Every click changes the live store, no undo/Publish; shop window shows icons, not products; "CK" initials badge |
| [Store settings](vendor/store-settings.md) | 24/36 Acceptable | 13/20 | Partial | Fail | No store photo upload (root of initials everywhere); auto-save on name/description; "Copy link" broken |

### Admin dashboard
| Page | Design | Audit | R1 | R2 | Top 3 issues |
|---|---|---|---|---|---|
| [Overview](admin/overview.md) | 21/32 Acceptable | 15/20 | Partial | Partial | Half-empty KPI and review panels; identical "LL" tiles for pending stores; five container styles |
| [Alerts](admin/alerts.md) | 22/36 Acceptable | 14/20 | Partial | n/a | Resolve has no confirm or undo; ~110px rows; urgent alert listed twice |
| [Stores](admin/stores.md) | 20/32 Acceptable | 14/20 | Partial | Fail | Initials instead of photos, repeated; pending cards ~320px each; filter pill overflows |
| [Store details](admin/store-details.md) | 23/36 Acceptable | 15/20 | Partial | Partial | Empty status/history panels; Suspend 12px under View store, confirm unverified; initials in header |
| [Orders](admin/orders.md) | 21/32 Acceptable | 15/20 | Partial | Partial | Two ~230px panels before the table; no search/sort/date range; display-size count |
| [Order details](admin/order-details.md) | 26/36 Good | 13/20 | Partial | Partial | "Customer" heading clipped at 1440; Cancel and refund confirm unverified; marigold used for a chart |
| [Payouts](admin/payouts.md) | 24/36 Acceptable | 15/20 | Partial | Partial | Free-text amount with no review step; empty helper column; store initials |
| [Users](admin/users.md) | 18/32 Acceptable | 14/20 | Partial | Fail | No role filter or sort; no user actions or record; owner cards are initials only |
| [Categories](admin/categories.md) | 23/36 Acceptable | 13/20 | Partial | Pass | Shopper preview lists a hidden category; stretched cards leave ~60px gaps; Edit jumps to a form at the top |
| [Featured products](admin/featured-products.md) | 23/36 Acceptable | 14/20 | Partial | Pass | "Next to decide" panel ~230px empty; no stock/sales/"already featured" info; Reject/Remove undo unverified |

## Shared dashboard shell (vendor + admin)
Covered once in [vendor/overview.md](vendor/overview.md) and [admin/overview.md](admin/overview.md): "Sign in" shown in the bar of a public dashboard; display-size page titles; the logo disappears below ~560px; the side nav doesn't stay in place on long pages; the phone menu repeats "Admin navigation" as visible text.

## Suggested fix order
1. Store photo upload + store photo on every store surface (issue 1).
2. Spacing tokens, compact page titles, `items-start` on two-column panels (issue 2).
3. Locale switch keeps the query (issue 3) and shared money/date formatters + `<bdi>` (issue 4).
4. Shared `DataTable` and one save model with confirms (issue 5).
5. Access/privacy fixes (issue 6), then accessibility names (issue 7).
