# Build notes 6: Add or edit product

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of this page. No separate designs are needed.

## Edit product

The same page as Add product, with these differences:

- Title: "Edit product", with the product's name under it
- Status has a third choice, "Archived": "Shoppers no longer see it. Past orders keep it."
- **Stock is not a field for options that are already saved.** Show the number and an "Adjust stock" button that opens the panel from brief 5, so every change is recorded and reserved items are respected. New options still get a stock field.
- The last bar says "All changes saved" or "You have unsaved changes"

## One version (simple product)

When "One version" is selected, the option boxes and the table are replaced by one row of four fields: SKU, Price, Old price (optional), In stock. The strip with totals is hidden.

Switching from "Several options" to "One version" asks first:

- Title: "Switch to one version?"
- Text: "The 6 options and their prices and stock are removed."
- Buttons: "Switch" and "Keep options"

This switch is for new products. Once an option has been ordered it can only be archived.

## Options

- Each combination appears once. Adding a value adds its rows; removing a value removes them.
- Removing a new option that isn't saved yet deletes it. Removing a saved option archives it, because the planned API can only archive one: "Small, Ink is archived. Shoppers no longer see it."
- Archived options move to the end of the table in #5a5878 with an "Archived" badge and a "Bring back" button. They don't count in the totals.
- At least one option must stay.

## Messages

Each error sits under its field with an icon and a #b42318 border. After a failed save, move the focus to the first error and show a summary at the top: "Fix 2 things before saving", with a link to each field.

| Case | Message |
|---|---|
| Name empty | Enter a name for the product. |
| Web address already used in this store | Another product already uses this address. Try stoneware-teapot-2. |
| Web address has other characters | Use lowercase Latin letters, numbers and hyphens. |
| No category | Choose a category. |
| Same combination twice | Small, Oat is already in the list. |
| SKU used twice or by another product | Ramen bowl already uses this SKU. Each option needs its own. |
| Old price not higher than the price | The old price must be higher than $38.00. |
| Price empty | Enter a price. |
| Stock is not a whole number | Enter a whole number, 0 or more. |
| Photo too large | teapot-side.jpg is larger than 5 MB. Choose a smaller photo. |
| Wrong file type | teapot.pdf is not a photo. Choose an image file. |
| Upload failed | teapot-side.jpg didn't upload. Buttons: "Try again", "Remove" |
| Save failed | Your changes weren't saved. Check your connection and try again. |

## Other states

- **Photos:** drag to change the order. Also give each photo "Move earlier" and "Move later" buttons, because dragging doesn't work for keyboard users.
- **Uploading while saving:** "Save product" waits: "1 photo is still uploading."
- **Saving:** fields are locked and the button shows "Saving…"
- **Saved:** go back to Products with the message "Saved Stoneware teapot"
- **Leaving with changes:** title "Leave without saving?", text "Your changes to Stoneware teapot will be lost.", buttons "Leave" and "Keep editing"
- **Store waiting for review:** products can be saved. Show next to Status: "Shoppers will see it once your store is approved."
- **Store suspended:** every field is read-only and there is no save bar

The last bar stays visible at the bottom of the window while the page scrolls.

## Mobile

- One column: Basics, Photos, Options and prices, then What shoppers see
- Photos in two columns, with the upload square first
- Each option is a closed row with its name, price and stock. Tapping it opens its SKU, price, old price and stock fields.
- The last bar stays at the bottom with "Cancel" and "Save product" in one row
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout. Product name, description, option names, SKU and web address keep the script the vendor wrote them in; SKU and web address always read left to right. Use Western digits. Write prices like this: 38.00 US$

| English | Arabic |
|---|---|
| Back to products | العودة إلى المنتجات |
| Add product, Edit product | أضِف منتجًا، عدّل المنتج |
| A new piece for the {store} shelf | قطعة جديدة على رف {store} |
| Basics | المعلومات الأساسية |
| Name | الاسم |
| Web address | عنوان الصفحة |
| Description | الوصف |
| Category | الفئة |
| Status | الحالة |
| Active: On sale in your store. | معروض: متاح للبيع في متجرك. |
| Draft: Only you can see it. | مسودة: لا يراه أحد غيرك. |
| What shoppers see | ما يراه المتسوّقون |
| excl. tax | غير شامل الضريبة |
| Photos | الصور |
| The first photo is the main one. All options share these photos. | الصورة الأولى هي الرئيسية، وكل الخيارات تستخدم الصور نفسها. |
| Main photo | الصورة الرئيسية |
| Remove | أزِل |
| Uploading, 60% | جارٍ الرفع، 60% |
| Add photos | أضِف صورًا |
| Up to 5 MB each | حتى 5 ميغابايت لكل صورة |
| Options and prices | الخيارات والأسعار |
| One version, Several options | إصدار واحد، عدة خيارات |
| Add value | أضِف قيمة |
| Add another option | أضِف خيارًا آخر |
| Option, SKU, Price | الخيار، رمز المنتج (SKU)، السعر |
| Old price (optional) | السعر القديم (اختياري) |
| In stock | في المخزون |
| Prices are before tax. An old price is shown crossed out, and must be higher than the price. | الأسعار قبل الضريبة. يظهر السعر القديم مشطوبًا، ويجب أن يكون أعلى من السعر. |
| Options, Price range | الخيارات، نطاق الأسعار |
| $38.00 to $56.00 | من 38.00 US$ إلى 56.00 US$ |
| Not saved yet | لم يُحفظ بعد |
| Cancel, Save product | إلغاء، احفظ المنتج |

## Good to know

**Sample data:** the stoneware teapot is invented. It is not in the Copper Kettle demo store or in the Products list from brief 5.

**Decided** (see [DECISIONS.md](../DECISIONS.md)). The API must use the same limits:

- **Photos:** 8 at most. When there are 8, the upload square is replaced by "8 photos, the most a product can have."
- **Options:** 3 kinds at most, such as Size and Glaze, and 50 combinations at most: "A product can have 50 options at most. Remove a value first."
- **A product can go on sale without a photo.** The PRD doesn't ask for one, and the store then shows its line icon. Show next to Status: "Add a photo, so shoppers can see what they buy."

**Photo descriptions:** the database has a text description for each photo (`alt_text`), but the PRD doesn't say who writes it. Until that is decided, use the product name.
