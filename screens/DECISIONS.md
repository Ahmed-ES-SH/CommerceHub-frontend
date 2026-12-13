# Decisions for the open questions

Decided on 2026-12-12, after checking the PRD and the backend plan. The briefs, the build notes, the PRD (OQ-21 to OQ-35) and the backend plan all follow them. The code doesn't yet, see the last section.

"PRD" means the PRD gives the answer. "Chosen" means it doesn't, and this is the option that fits its rules best.

## Money and orders

| Question | Decision | Why |
|---|---|---|
| When is the seller's share taken back? | **When the order is cancelled,** also if the customer's refund fails later | Chosen. The PRD wants exactly one `refund_debit` per cancelled order (US-ORD-03) but doesn't say when. At that moment the items are back in stock and the seller has earned nothing. Waiting could pay out money that belongs to the customer |
| What status does an order have after the admin fixes a failed refund? | It stays "Refund failed". The alert note is the record | PRD: the status has no next step |
| Can a suspended store be paid out? | **Yes.** The dialog reminds the admin that the store is suspended | PRD: only the available balance counts (US-STORE-07) |
| Can a suspended seller cancel paid orders? | **No,** only update delivery. The customer and the admin can cancel | PRD: US-STORE-04 |
| Can the seller read the payout note? | **Yes.** The field says "Note for the store" | Chosen. The API already sends it to the seller |
| What is "sales volume"? | All paid orders with shipping and tax, without cancelled ones, for all time | Chosen. It then matches the store balances |

## Accounts and privacy

| Question | Decision | Why |
|---|---|---|
| Does the demo admin see real people's names and emails? | **No.** The API hides them. Sample people stay visible | Chosen. Anyone can sign in with the demo accounts |
| Does the demo seller see them? | **No,** in orders, subscribers and the CSV file | Same reason: real visitors can order from the demo store |
| Must a new email address be confirmed? | It works at once, after the password is entered. Confirming is offered, not required | PRD: buying needs no confirmed email (US-AUTH-01) |
| Are other devices signed out after a password change? | **Yes** | Chosen. Someone with the old password loses access |
| How long does a reset link work? | 30 minutes | Chosen. The built page already says so |

## Stores

| Question | Decision | Why |
|---|---|---|
| Can a seller delete their store? | **Yes, if it has no orders, payouts or balance entries** | PRD: only the demo seller is not allowed to (US-DEMO-03). The database blocks the rest |
| Can the web address change? | **No** | Chosen. The planned API doesn't take it, and shared links keep working |
| Does a new name or logo need a new review? | No | PRD: there is no step from active back to review |
| Can a seller edit while waiting for review? | Yes. An approval is refused if the store changed while the admin was reading | Chosen. Nobody approves a text they didn't read |
| Does a suspension need a reason? | Yes | Chosen. The seller's banner shows it |
| Is there an email about a suspension? | No | PRD: emails only for approval and rejection |
| Name and description | The name has 20 characters at most. The description is required | Chosen. DESIGN.md has the limit, and the directory shows the description |

## Products and pages

| Question | Decision | Why |
|---|---|---|
| Photos and options per product | 8 photos, 3 kinds of options, 50 combinations at most | Chosen |
| Must a product have a photo to go on sale? | No, but the form asks for one | Chosen. The PRD has no such rule |
| Can a category be deleted? | Only when nothing uses it. Otherwise it can be hidden | Chosen. The planned API has both |
| Which landing page sections exist? | The seven of the PRD and "All products" | Chosen. Without it, shoppers can't see everything a store sells |
| What happens to the built plain text section? | It becomes "Text and image" without a photo | PRD: it isn't one of the seven sections |
| Where does a category tile lead? | It filters the products on the same page | Chosen. There is no store category page |
| How are coupon dates counted? | In the time zone of the seller's browser, with the whole end day | Chosen |
| Does unsubscribing work for a suspended or deleted store? | Yes, always | Chosen. Nobody should be kept on a list |

## Emails and the site

| Question | Decision | Why |
|---|---|---|
| How many emails for a cancelled order? | One, when the refund is confirmed. A failed refund gets its own "delayed" email | Chosen. Two would say the same |
| The footer link "How it's built" | Link it to the case study when that is public. Hide the link until then | Chosen. The PRD plans a case study, not a page |
| The admin users list | Keep it, read-only | Chosen. The project spec has it |

## What must change in the code

**Backend** (tasks in `backend/specs/001-commercehub-platform/tasks.md`)

| Already built, so it must be changed | Task |
|---|---|
| Store names up to 20 characters, description required | T217 |
| Approving or rejecting is refused when the store changed meanwhile | T218 |
| At most 3 kinds of options, 50 variants and 8 photos | T219 |
| A new store starts with a Hero and All Products | T220 |

| New | Task |
|---|---|
| Deleting an unused store | T221, T222 |
| Hiding real people from the demo accounts | T223, T224 |
| Password reset by email | T225, T226 |
| Confirming an email with a code | T227, T228 |

The other decisions are written into tasks that weren't built yet, such as T169 and T170 for taking back the seller's share.

**App**

1. The built Verify email page says the account is activated by the code, and "Your bags and store tools unlock the moment your email is verified." The PRD says nobody needs a confirmed email to buy, so these texts must change.
2. Convert Copper Kettle's plain text section to "Text and image".
3. `textOnColor()` must make mid-tone colors slightly darker, so the text reaches 4.5:1.
4. Hide the footer link "How it's built" until the case study is public.
