# Task T037: the vendor product form (screen V5), part 1

You are a coding agent working in the CommerceHub frontend repository (Next.js, TypeScript). This file is your complete task. Start no other agents.

## Before you start
- Read `AGENTS.md` and follow it.
- Run `git status`. Another session left uncommitted work in this copy. Don't commit, push, stash, reset or revert anything.
- Make sure no other agent is editing the same files right now.

## What you own
- `app/components/vendorDashboard/vendor/products/productId/**`
- The routes `products/new` and `products/[productId]`, next to the seller's products list route, in the same route group `(frame)`
- New helpers, hooks and schema for the form, in `app/helpers/dashboard`, `app/hooks/dashboard` and `app/lib/dashboard`
- A new translation namespace `productForm`, in English and Arabic, plus its registration
- In `vendorTypes.ts` and `vendorIndex.ts`, you may add a field and its calculation

**Not yours:** the products list, the stock panel and every other page. Don't change them.

## Read first
- The T037 to T039 lines of `specs/001-remaining-screens/tasks.md`
- Row V5 of `specs/001-remaining-screens/contracts/routes.md`
- All of `screens/docs/build-notes/06-add-or-edit-product.md`
- Product and Variant in `specs/001-remaining-screens/data-model.md`
- Grep `screens/html_screens/vendor_dashboard_add_product/code.html`

The build notes win over the HTML. For form patterns, copy the Create store page and its hook and schema.

## Part 1 scope
Parts 2 (several options) and 3 (photos, editing a saved product) come later, so leave room for them.

- **Both addresses load:** `new` is an empty form. `[productId]` reads the product on the server through a helper, marked as a SWAP POINT. A wrong id, or another store's product, shows "Page not found". The failed-load and loading states match the other vendor pages.
- **Details:**
  - Name
  - Web address: proposed from the name until the seller types one. Always left to right, with the store's address before it. Use the same pattern constant as the store's address, and don't copy the regex.
  - Description
  - Category: second-level and visible only, shown as "Food and drink > Teaware" in the page's language
  - Status (ChoiceCards): Active and Draft, plus Archived only when editing, with the sentences from the notes
- **"One version":** SKU, price, old price (optional) and in stock. Money goes through `app/helpers/global/moneyInput.ts` as whole cents. For a saved version, stock is not a field: show the number only, because T039 adds the Adjust stock button. Prices say "excl. tax".
- **"One version / Several options" choice:** the choice itself belongs to part 2, so don't show a choice that does nothing. A saved product with several options shows its details and a read-only list of its options until part 2. Saving must never drop or change them.
- **"What shoppers see":** a preview card that follows what is typed, in the store's colours (`storeThemeStyle`). With no photo, show the store's line icon.
- **Next to Status:** "Shoppers will see it once your store is approved." for a waiting store, and "Add a photo, so shoppers can see what they buy." when there's no photo.
- **Photos:** they come in T039. Don't draw a fake photos area, and say in your report where it will go.
- **Errors:** show every message from the notes' table that concerns these fields, under the field, with an icon and a border. After a failed save, show the summary "Fix 2 things before saving", with a link to each field (`ErrorSummary`, with plural forms in both languages), and move focus to the first error.
- **Server answers:** use ActionResult codes for address taken (with the suggestion), SKU used (with the other product's name) and failed. Nothing typed is lost. The form doesn't guess these from sample data in the browser. "use server" is fine only where sample data about people would otherwise reach the browser, and products have none.
- **SaveBar** at the bottom of the window while scrolling: "Not saved yet" for a new product, and "All changes saved" or "You have unsaved changes" when editing. Cancel goes back to Products. "Saving…" locks every field. After a save, go back to Products with the toast "Saved Stoneware teapot", with the name through `isolate()`.
- **Leaving with changes:** use `useUnsavedChanges` with the notes' words and the product's name in them ("this product" while it has none). Write natural Arabic.
- **Suspended store:** every field is read-only, with no save bar and a sentence that says why. A waiting store can save.
- **Phones:** one column, in the order Basics, (Photos), Options and prices, What shoppers see. Nothing scrolls sideways, and targets are at least 44px. The bar never covers the last field.
- **Form code:** use react-hook-form with zodResolver, with the schema in `app/lib/dashboard/` and the messages passed in. Shape the form's values as a LIST of versions from the start (one entry for now), so part 2 adds rows without rewriting the schema. Keep the hook small, and split it by responsibility.
- **Links:** the list's "Add product" and "Edit" links must land on these pages. Check the addresses in `routes.ts`, and don't change the list.
- **Mock states:** add `?mock=` names for address taken, SKU used, save failed, load failed and loading, plus the store states that already exist. List them in your report.

Another agent may have moved shared pieces out of `createStoreSchema.ts`, such as the address pattern or the name rules. Look where they are when you start, and import from there.

## When you finish
1. Run the checks and fix what fails in your files:
   ```
   npm run lint && npm run check:lines && npm run check:translations && npx tsc --noEmit
   ```
2. Run the clean-code-guard and test-guard skills on your changes, if they're installed.
3. Don't commit anything.
4. Report:
   - the files you added or changed
   - the check results
   - guard results, written as `clean-code-guard: N fixed, N flagged`
   - the `?mock=` names
   - where the photos area will go
   - anything you left undone
