# Brief 9: Vendor balance

Screen V9 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for one page, nothing more:**

1. Balance

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub vendor" Stitch project, with `DESIGN.md` already imported.
2. Approve the Overview page from brief 4 first. This prompt reuses its frame, panels and table.

## Prompt: Balance

```text
Design the Balance page of the CommerceHub vendor dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, side navigation, panels and table from the approved Overview page in this project. "Balance" is the current item in the navigation.

GOAL
Karim sees how much he can be paid now, how much is on hold and until when, and how every sale, refund and payout changed his balance. He can only read this page. CommerceHub pays him and records it.

LOOK: RICH AND FULL
- A confident, busy shop office: solid panels, very big numbers, real product photos. It must never look like a bare table on a grey background.
- Every photo is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes or placeholder icons.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and big numbers use Anybody, extra wide and heavy. Numbers line up in columns.

PAGE, from top to bottom
1. Title "Balance", with "What Copper Kettle has earned, and what is on its way" under it.
2. Two tall panels in one row:
   - Left, solid #1b1a3a with white text, "Available": a large wallet icon, "$1,284.60" as the largest number on the page, and "Ready to be paid out to you."
   - Right, solid #dfe3ff, "Pending": a large clock icon, "$533.10" very large, and "Each sale stays on hold for 7 days." Below, one thick horizontal bar that fills the width, split into three parts sized by amount, in three shades of #1b1a3a. Under each part, its date and amount: "Dec 16" $93.48, "Dec 18" $330.88, "Dec 19" $108.74
3. "How it adds up", full-width white panel. Four large numbers in one row, joined by a big minus, minus and equals sign, each with a label and a small line under it:
   - $2,940.50 "Customers paid", "28 orders, without refunded ones"
   - − $110.55 "Platform fee", "5% of items after discounts"
   - − $1,012.25 "Already paid out", "2 payouts"
   - = $1,817.70 "Your balance", "Available plus pending", in a solid #eef0f5 box
4. Two panels in one row:
   - "How one sale becomes your share", half width: 96px photos of a speckled mug and a ramen bowl beside "Order CH-000123". Then like a receipt: Order total $113.04. Platform fee −$4.30, with "5% of $86.00. Tax and shipping aren't counted." A 2px line. "Your share" $108.74 in very large type.
   - "Paid out to you", half width: "$1,012.25" very large. Two rows with a bank icon: "Dec 1, 2026", "Reference TR-2041", $526.15. "Nov 24, 2026", "Reference TR-2036", $486.10. Below, a #dfe3ff strip with an info icon: "The CommerceHub team pays you outside this site and records it here."
5. "Balance history", one large white panel:
   - Filter pills: All 34 (selected, #1b1a3a fill), Sales 30, Refunds 2, Payouts 2
   - Table header on a #eef0f5 strip: Date, Entry, Order total, Platform fee, Amount, Available
   - Rows are 72px tall. "Entry" starts with a 48px square: a pottery photo for sales, a turning arrow icon for refunds, a bank icon for payouts. Then the type in bold, with the order number or reference under it. Amounts are bold with a plus or minus sign.
   - Dec 12. Sale, CH-000123. $113.04. −$4.30. +$108.74. On hold until Dec 19
   - Dec 11. Sale, CH-000120. $345.37. −$14.49. +$330.88. On hold until Dec 18
   - Dec 9. Sale, CH-000117. $97.08. −$3.60. +$93.48. On hold until Dec 16
   - Dec 8. Refund, CH-000112. Dash. Dash. −$43.34. On hold until Dec 14
   - Dec 7. Sale, CH-000112. $44.64. −$1.30. +$43.34. On hold until Dec 14
   - Dec 4. Sale, CH-000105. $122.16. −$4.70. +$117.46. Since Dec 11
   - Dec 3. Sale, CH-000101. $92.52. −$3.40. +$89.12. Since Dec 10
   - Dec 2. Sale, CH-000098. $69.72. −$2.40. +$67.32. Since Dec 9
   - Dec 1. Payout, TR-2041. Dash. Dash. −$526.15. Paid out
   - Dec 1. Sale, CH-000094. $133.56. −$5.20. +$128.36. Since Dec 8
   - "On hold" has a clock icon, "Since" has a check icon, "Paid out" has a bank icon. All in #1b1a3a.
   - Panel footer: "Showing 1 to 10 of 34", "Previous" (disabled) and "Next" as outlined pills

DO NOT ADD
A "Withdraw" or "Request payout" button, bank account or card details, line charts, trend arrows, green or red amounts, invoices, export, a date picker, any marigold button, the store's orange, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a white panel that fills the full width, make the numbers and photos about 30% larger, and keep 24px between panels.` |
| Images are grey boxes or icons | `Replace every product placeholder with a realistic, well-lit photo of handmade pottery that fills its frame.` |
| Panels end at different heights | `Make the panels in each row end at the same height by enlarging the numbers and photos and spacing the content evenly. Do not leave blank space at the bottom.` |
| A withdraw or payout button appears | `Remove the button. Sellers can't request a payout. The CommerceHub team pays them and records it.` |
| Amounts are green and red | `Show all amounts in #1b1a3a. The plus or minus sign and the word Sale, Refund or Payout tell them apart.` |
| Line charts appear | `Remove the charts. Keep only the thick bar that splits the pending amount into three dates.` |
| The numbers changed | `Use exactly these totals: Available $1,284.60, Pending $533.10, Your balance $1,817.70.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The page looks full: solid panels, big numbers and photos, with no large blank spaces
- [ ] The frame, panels and table match the approved Overview
- [ ] Available and Pending are clearly different, and the same as on the Overview
- [ ] The three pending dates add up to $533.10
- [ ] Sales, refunds and payouts are told apart by a word, an icon and a sign, not only by color
- [ ] There is no button to withdraw or request money

## Save the result

Export the HTML to:

- `screens/vendor_dashboard_screens/balance/code.html`
