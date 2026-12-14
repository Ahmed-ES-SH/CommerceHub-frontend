# Contract: What the API Doesn't Send Yet

Collected from the "Good to know" parts of the build notes and the backend's contracts. None of it blocks
this feature, because the screens use sample data. Each must be settled before its page is connected.

| Screen | Missing | Notes |
|---|---|---|
| W2, V11 | Nothing now. `product_grid` and the field names are already in the backend plan | 16, 19 |
| W3 | The closed store's color and typeface. `STORE_UNAVAILABLE` for its product pages | 15 |
| C2 | The reason a coupon is refused. `COUPON_INVALID` covers five cases | 20 |
| C4 | Product names, number of items, photos, the store's look | 18 |
| C5 | The payment link and when it ends | 18 |
| C6 | Counts and photos for "Your orders", the saved language | 17 |
| A1 | The reset link setting is 60 minutes, the page says 30. A link can't be checked before sending | 17 |
| V2 | A check whether a web address is free | 08 |
| V5 | Uploading photos before the form is saved. `POST /vendor/products/{id}/images` needs a product that exists, and adds the photo at once: cancelling the form would leave it there, and replacing one of 8 photos is refused as a 9th | 06 |
| D2 | Up to three product photos for each waiting store | 11 |
| D3 | The total paid out | 11 |
| D4 | The Arabic name, and products in each category | 14 |
| D8 | All balances in one request, and the three totals | 13 |
| D9 | The joined date and the three counts | 13 |
| D10 | Finding any product by name with its featured state | 14 |
| V13, V14 | One coupon by id, the result of deleting, counts, the last order, the example cart's two receipts | 20 |
| V15, W6, D11 | See "still missing" and "Needed from the API" in the notes | 21, 22 |

Hand this list, and emails E1 to E4 with build notes 23 and 24, to the backend plan (T076).
