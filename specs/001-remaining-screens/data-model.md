# Data Model: The Remaining Screens

Types for the sample data. Names follow the backend (`backend/specs/001-commercehub-platform/data-model.md`
and its `contracts/`), so connecting the API later changes helpers and not components.

Conventions: money ends in `_cents` (whole numbers, USD), times are ISO-8601 in UTC, ids are strings.
Limits count characters after trimming.

## Order (`app/lib/global/orderTypes.ts`)

| Field | Values |
|---|---|
| `Order.number` | `CH-000123` |
| `Order.status` | `pending_payment`, `confirmed`, `expired`, `cancelled` |
| `Order.payment_status` | `unpaid`, `paid`, `failed`, `refund_pending`, `refunded`, `refund_failed` |
| `Order.fulfillment_status` | `unfulfilled`, `processing`, `shipped`, `delivered` |
| `Order.totals` | `subtotal_cents`, `discount_cents`, `shipping_cents`, `tax_cents`, `grand_total_cents` |
| `Order.shipping_address` | Required: `recipient_name`, `line1`, `city`, `postal_code`, `country` (two letters). Optional: `line2`, `state`, `phone` |
| `Order.reserved_until` | Set only while `pending_payment` |
| `Order.history[]` | `axis`, `from`, `to`, `actor_type`, `reason`, `at` |

Words on screen: `pending_payment` is "Waiting for payment", `refund_pending` is "Refund in progress",
`unfulfilled` is "Not started".

**Allowed changes**

```text
order:     pending_payment → confirmed | expired | cancelled      confirmed → cancelled
payment:   unpaid → paid | failed     paid → refund_pending → refunded | refund_failed
delivery:  unfulfilled → processing → shipped → delivered         only while confirmed, never back
```

The history's `reason` is one of nine codes. Each audience has its own words for them: build notes 07
(seller), 12 (admin) and 18 (shopper).

`VendorOrder` adds the customer and `platform_fee_cents`. `AdminOrder` adds the store, the Stripe ids and
the linked payment event. The shopper's type has **neither** the fee nor the seller's share.

## Cart (`app/lib/global/cartStore.ts`)

| Field | Rule |
|---|---|
| `CartLine.qty` | 1 to 10. **The code allows 99 today** (`MAX_LINE_QTY`) |
| `CartAdjustment.type` | `quantity_reduced`, `removed_unavailable`, with `from` and `to` |
| `CartStoreGroup.can_sell` | `false` keeps the items and turns checkout off |

## Account

| Field | Rule |
|---|---|
| `User.name` | Required, up to 120 |
| `User.email` | Required, full address, up to 255 |
| `User.password` | At least 8 characters, no other rule |
| `Session` | `unknown`, `signedOut`, or `signedIn` with `Me` (name, email, `is_platform_admin`, `is_demo`, `store`) |

## Store

| Field | Rule |
|---|---|
| `Store.name` | Required, up to 20 |
| `Store.slug` | Required, `^[a-z0-9]+(-[a-z0-9]+)*$`, up to 80, unique, never changes |
| `Store.description` | Required, up to 2,000 |
| `Store.logo` | Optional, an image up to 2 MB |
| `Store.theme.primary_color` | `#RRGGBB`. The other three colors are worked out from it |
| `Store.theme.font` | A key from `storeFaces.ts` |
| `Store.status` | `pending`, `active`, `rejected`, `suspended` |
| `Store.rejection_reason` | Required to reject or suspend, up to 1,000 |
| `Store.updated_at` | Sent back unchanged with approve and reject |

```text
pending → active | rejected     rejected → pending (3 times in 24 hours)     active ⇄ suspended
```

`pending` is "Waiting for review" on screen. Only `active` can sell. Only `suspended` is read-only.

## Product (vendor)

| Field | Rule |
|---|---|
| `Product.name` | Required |
| `Product.slug` | Same pattern as `Store.slug`, unique in the store |
| `Product.category_id` | Required, a visible second-level category |
| `Product.status` | `draft`, `active`, `archived` |
| `Product.images` | Up to 8, each up to 4 MB |
| `Product.featured_status` | `none`, `nominated`, `approved`, `rejected` |
| `Variant.attributes` | Up to 3 kinds, each combination once |
| `Product.variants` | 1 to 50 that aren't archived |
| `Variant.sku` | Required, unique in the store |
| `Variant.price_cents` | Required |
| `Variant.compare_at_price_cents` | Optional, higher than the price |
| `Variant.on_hand` | A whole number, 0 or more. Typed only for new options |
| `Variant.available` | Given by the API: `on_hand` minus `reserved` |
| `StockAdjustment.delta` | Not 0, and never below what is reserved |

## Money of a store

| Type | Fields |
|---|---|
| `Balance` | `available_cents` (can be negative), `pending_cents`, `next_available_at` |
| `LedgerEntry` | `type` (sale, refund, payout), `amount_cents`, `order`, `available_at`, `created_at` |
| `Payout.amount_cents` | More than 0 and at most the available balance |
| `Payout.reference` | Optional, up to 100 |
| `Payout.note` | Optional, up to 2,000. The seller reads it |

## Admin

| Field | Rule |
|---|---|
| `Alert.type` | `refund_failed`, `auto_refund_order_not_payable`, `auto_refund_amount_mismatch`, `webhook_processing_failed` |
| `Alert.resolution_note` | Optional, up to 1,000. A resolved alert can't be opened again |
| `Category.name`, `Category.name_ar` | Both required, up to 100, unique in the same place |
| `Category.parent_id` | Empty for a main category. Two levels at most |
| `Category.is_active` | `false` shows "Hidden" |

Alert texts are built from the type and its values, never from the stored English message.

## Landing page section

A page has up to 20 sections: `{ id, type, props }`, once as a draft and once as published.

| Type | Props |
|---|---|
| `hero` | `heading` ≤80 and `subheading` ≤240 required, `cta_label` ≤40, `cta_href`, `image_key` |
| `featured_products` | `heading` ≤60 required, `product_ids` 1 to 8 |
| `product_grid` | `heading` ≤60 required, `lede` ≤200, `show_filter` (on by default) |
| `categories_grid` | `heading` ≤120, `category_ids` 1 to 12 |
| `banner` | `text` ≤200 required, `cta_label` ≤40, `cta_href` |
| `text_image` | `heading` ≤120, `body` ≤2,000 required, `image_key`, `image_side` |
| `faq` | `heading` ≤120, `items` 1 to 20 of `question` ≤200 and `answer` ≤1,000 |
| `newsletter_cta` | `heading` ≤60, `body` ≤240 and `button_label` ≤30, all required |

- `Section.cta_label` and `Section.cta_href` come together or not at all. The link starts with one `/` and has at most 500 characters.
- `Section.image_side` is `left` or `right` in the data, and start or end on screen.
- **To change in the built code**: the hero uses `headline` and `subtext`, and a `text` type exists. Both follow this table after T028.

## Coupon

| Field | Rule |
|---|---|
| `Coupon.code` | `^[A-Z0-9_-]{3,40}$`, unique in the store, locked after saving |
| `Coupon.type` | `percentage` or `fixed`, locked after saving |
| `Coupon.percent_bps` | 1 to 10,000 (0.01% to 100%) |
| `Coupon.amount_cents` | More than 0 |
| `Coupon.min_subtotal_cents` | Optional, 0 or more |
| `Coupon.starts_at`, `Coupon.expires_at` | Optional, the end after the start. The whole end day counts |
| `Coupon.usage_limit` | Optional, at least 1 and not below `used_count` |

The status is worked out. The first that fits: Off, Expired, Limit reached, Scheduled, Active.

## Subscriber

`Subscriber.email`, `Subscriber.subscribed_at`. The list holds only people who are subscribed now.
