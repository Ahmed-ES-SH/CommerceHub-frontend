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
4. Open each state from its build notes with `?mock=`. The page's brief lists the names. Common ones:
   `empty`, `failed`, `pending`, `rejected`, `suspended`.

## For each story

| Story | Do this | Expect |
|---|---|---|
| 1 Buy | Add one product each from Copper Kettle and Northwind Knits. Check out Copper Kettle | Two bags. After paying, the other is still in the cart |
| 2 Account | Open `/en/nowhere`, `/en/s/nobody`, `/ar/s/copper-kettle/products/nothing` | Three different texts, with header and footer |
| 3 Storefront | Open `/en/s/copper-kettle`, press a category tile, copy the address into a new tab | The same category is chosen |
| 4 Sell | Open `/en/vendor?mock=suspended`, then Products and Orders | The banner is on each page. Only delivery can change |
| 5 Admin | Sign in as the demo admin and approve a store | "This isn't allowed in the demo. Nothing was changed." |
| 6 Orders | Open `/en/orders/CH-000123` and cancel it | "Order cancelled. Your refund is on its way." |
| 7 Grow | In the builder, clear the newsletter's button label | Publish is off and the bar names the problem |
| 8 Overview | Open `/en/admin` | $53.29 + $566.36 + $790.36 = $1,410.01. The design shows larger example amounts |

## Light checks (the delegated agent runs these)

```bash
npm run lint && npm run check:lines && npm run check:translations && npx tsc --noEmit
```
