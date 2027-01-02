# Quickstart: Checking the Screens

How the owner checks a finished page. Agents run the light checks. No one runs a build.

## Start

```bash
npm run dev
```

Open `http://localhost:3000/en` and `http://localhost:3000/ar`. Sign in with a demo account from the Sign
in page to be a shopper, a seller or an admin.

## For every page

1. Open it in `/en` and `/ar`.
2. Make the window 360px wide. Nothing scrolls sideways.
3. Use it with Tab, Enter, Space and Escape only.
4. Check the states from its build notes with real data (common ones: `empty`, `failed`, `pending`,
   `rejected`, `suspended`). The `?mock=` addresses are gone (plan 16). For `failed`, stop the API; a
   public page that is already built stays up.

## For each story

| Story | Do this | Expect |
|---|---|---|
| 1 Buy | Add one product each from Copper Kettle and Northwind Knits. Check out Copper Kettle | Two bags. After paying, the other is still in the cart |
| 2 Account | Open `/en/nowhere`, `/en/s/nobody`, `/ar/s/copper-kettle/products/nothing` | Three different texts, with header and footer |
| 3 Storefront | Open `/en/s/copper-kettle`, press a category tile, copy the address into a new tab | The same category is chosen |
| 4 Sell | Suspend a store you made, as a real admin (`make artisan ARGS="admin:grant {email}"`). As its seller, open `/en/vendor`, then Products and Orders | The banner is on each page. Only delivery can change |
| 5 Admin | Sign in as the demo admin and approve a store | "This isn't allowed in the demo. Nothing was changed." |
| 6 Orders | From `/en/orders`, open a paid order that isn't being prepared yet and cancel it | "Order cancelled. Your refund is on its way." |
| 7 Grow | In the builder, clear the newsletter's button label | Publish is off and the bar names the problem |
| 8 Overview | Open `/en/admin` | Commission, paid out and store balances add up to the sales volume |

## Light checks (the delegated agent runs these)

```bash
npm run lint && npm run check:lines && npm run check:translations && npx tsc --noEmit
```
