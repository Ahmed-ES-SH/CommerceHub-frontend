# Contract: Data Helpers

Components never import sample data. They get it from one helper per request, and that helper is the only
thing that changes when the API is connected.

## Reading

```ts
// app/helpers/dashboard/getVendorOrders.ts
export async function getVendorOrders(filters: VendorOrderFilters): Promise<Paginated<VendorOrderSummary>>
```

- The name says what it gets. It returns the API's `data` shape, and lists also return `meta`.
- A missing **or forbidden** record returns `null`. The page then calls `notFound()`.
- A failed load throws. The page shows its own "didn't load" panel, never an empty list.
- A closed store returns `{ unavailable: true, store: { slug, name } }`.

## Changing

```ts
// app/helpers/dashboard/mockCancelOrder.ts
type ActionResult<T, Code extends string> = { ok: true; data: T } | { ok: false; code: Code }
```

- `code` is the API's own code, for example `ORDER_NOT_CANCELLABLE` or `STORE_CHANGED`. The component turns it into its text.
- The sample version waits about 600 ms, like `mockSignIn`, so "Saving…" can be seen.
- It starts with a `SWAP POINT` comment that names the endpoint.
- For the demo admin it answers `DEMO_READ_ONLY` and changes nothing.

## Places

| Who uses it | Helpers | Sample data |
|---|---|---|
| Several areas: catalog, orders, session | `app/helpers/global/` | `app/lib/global/mockData/` |
| Public pages | `app/helpers/website/` | `app/lib/global/mockData/` |
| Shopper, vendor and admin pages | `app/helpers/dashboard/` | `app/lib/dashboard/mockData/` |

The sample records must agree with each other: CH-000123 is the same order for Mona, for Copper Kettle and
for the admin.
