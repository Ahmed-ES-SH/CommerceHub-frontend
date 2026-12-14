# Plan: T037 vendor product form (screen V5), part 1

Source brief: `briefs/T037-product-form-part1.md`
Scope: vendor add/edit product at `/vendor/products/new` and `/vendor/products/[productId]`.
Part 1 covers basics, one version, status, preview, save flow, errors and store states. Photos, several options and full editing of saved options come in parts 2 and 3.

## Decisions locked

- `saveProduct` extends `ActionResult`: `ActionResult<SavedProduct, "FAILED">` plus separate `ADDRESS_TAKEN` (with suggestion) and `SKU_TAKEN` (with the other product's name) branches.
- All three small shared edits are allowed: `useUnsavedChanges` optional copy/`requestLeave`, `StoreAddressBox` `prefix`, `getVendorProduct` `scenario`.
- Preview with no photo uses the chosen category's icon, falling back to `jar`.
- Mock names: `addressTaken`, `skuTaken`, `saveFailed`, `failed`, `loading`, plus the existing `pending`, `new`, `rejected`, `suspended`.

## Files to add

### Schema and helpers

- `app/lib/dashboard/productFormSchema.ts` — Zod schema, inferred types, defaults, shared limits. Values are a list of versions from the start:
  `versions: [{ id?, sku, priceCents, compareAtPriceCents, onHand }]`.
  Part 1 uses one entry; part 2 adds rows without changing the schema.
- `app/lib/dashboard/productFormOptions.ts` — status choices, category-icon fallback map, other constants.
- `app/helpers/dashboard/productFormValidation.ts` — turns `productForm` translations into schema messages.
- `app/helpers/dashboard/getProductFormData.ts` — server loader: product, store, categories. SWAP POINT.
- `app/helpers/dashboard/getProductCategoryOptions.ts` — localized second-level category options with paths such as `Food and drink > Teaware`.
- `app/helpers/dashboard/saveProduct.ts` — mock save with ActionResult codes. SWAP POINT.

### Hooks

- `app/hooks/dashboard/useProductForm.tsx` — react-hook-form setup, defaults, slug suggestion, dirty state.
- `app/hooks/dashboard/useProductFormSave.tsx` — submit, saving lock, toast, redirect, server errors.
- `app/hooks/dashboard/useProductFormErrors.ts` — field/server error mapping, summary, first-error focus.

### Components

Each in `app/components/vendorDashboard/vendor/products/productId/`, one component per file:

- `ProductForm.tsx` — composition and submit.
- `ProductFormBasics.tsx` — name, address, description, category.
- `ProductFormVersion.tsx` — SKU, price, old price, stock.
- `ProductFormOptions.tsx` — one-version panel or read-only multi-option list; status choices and notes.
- `ProductFormOptionsList.tsx` — read-only saved options.
- `ProductFormPreview.tsx` — “What shoppers see”.
- `ProductFormStatusNote.tsx` — approval and missing-photo notes.
- `ProductFormSuspendedNote.tsx` — suspended-store explanation.

### Routes

- `app/[locale]/(vendorDashboard)/vendor/(frame)/products/new/page.tsx`
- `app/[locale]/(vendorDashboard)/vendor/(frame)/products/[productId]/page.tsx`

Both stay thin: read `locale`, check `hasLocale()`, load data, render `ProductForm`.

## Files to change

- `app/translations/en/productForm.json` and `app/translations/ar/productForm.json` — complete the namespace.
- `app/hooks/global/useUnsavedChanges.tsx` — optional copy and `requestLeave`; keep current defaults for other pages.
- `app/components/vendorDashboard/shared/StoreAddressBox.tsx` — add `prefix` prop, default `/s/`.
- `app/helpers/dashboard/getVendorProduct.ts` — handle `failed` and `loading` scenarios.

`productForm` is already registered in `app/lib/global/translations.ts`. Do not change the products list or `routes.ts`; its product routes already exist.

## Form rules

- Name: required.
- Web address: required; validated with the shared `STORE_SLUG_PATTERN` and `STORE_SLUG_MAX`; suggested from the name until the seller edits it.
- Description: optional.
- Category: required; second level only; shown as a localized parent > child path.
- Status: `active` and `draft`; `archived` only when editing.
- Version: SKU required; price required; old price optional and must be higher than the price; stock a whole number ≥ 0.
- At least one version must remain.
- Prices are whole cents through `app/helpers/global/moneyInput.ts`.
- Saved versions: stock is displayed as a number, not a field, until T039.
- A saved product with several options shows a read-only list; saving must preserve every option.

## Screen behaviour

- Desktop: Basics (2/3) + Preview (1/3), then Options and prices.
- Mobile: Basics → Photos slot → Options and prices → What shoppers see.
- Photos are not drawn in part 1. Leave the slot between Basics and Options and report that location.
- Product address reads left to right using `StoreAddressBox prefix={"/s/{storeSlug}/products/"}`.
- Preview follows typed values, uses `storeThemeStyle`, first image if saved, otherwise the category icon with `jar` fallback.
- Status notes: waiting-store approval sentence, and “Add a photo…” when there is no photo.
- Suspended store: all fields read-only, no SaveBar, sentence explaining why. Waiting store can save.
- SaveBar stays at the bottom while scrolling. New: “Not saved yet”. Edit: “All changes saved” or “You have unsaved changes”. Cancel returns to Products. Saving locks every field.
- Success: toast “Saved {name}” with the name through `isolate()`, then back to Products.
- Leaving with changes uses `useUnsavedChanges`; text includes the product name, or “this product” while it has none.
- Errors: message under the field with icon and border; `ErrorSummary` title pluralized in both languages; links to fields; focus first error.
- Failed saves preserve every typed value. The browser never guesses address/SKU conflicts from sample data.

## Mock states

- `?mock=addressTaken` — address conflict, suggestion returned.
- `?mock=skuTaken` — SKU conflict, other product name returned.
- `?mock=saveFailed` — save failure.
- `?mock=failed` — load failure.
- `?mock=loading` — loading state.
- Existing store states remain: `pending`, `new`, `rejected`, `suspended`.

## Verification

- Run `clean-code-guard` on changed production code.
- Run `test-guard` on changed tests (none expected).
- Per owner rules, hand over the check command instead of running it:
  `npm run lint && npm run check:lines && npm run check:translations && npx tsc --noEmit`
- No build, package install, commit, push, stash or reset.
- Check the page in `/en` and `/ar` before landing.

## Acceptance checklist

- Both routes render; wrong or foreign product shows Page not found.
- Add and Edit links from the unmodified products list land on these routes.
- Address is suggested, editable, LTR and validated with shared constants.
- Category is second-level and localized.
- Status behaviour matches the build notes, including edit-only Archived.
- One-version fields validate as specified; money is whole cents; saved stock is read-only.
- Preview follows the form in store colours and uses the fallback icon.
- All listed errors, summary pluralization and focus behaviour work.
- SaveBar states, saving lock, cancel, toast and redirect work.
- Unsaved-changes dialog includes the product name.
- Suspended and pending store behaviour matches the notes.
- Mobile is one column in the required order with working tap targets and no overlap.
- All strings exist in both translation files; layout uses logical properties.
- All files stay at or under 300 lines.
