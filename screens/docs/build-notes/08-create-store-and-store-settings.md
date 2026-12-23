# Build notes 8: Create store and Store settings

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

## Built now (plan 05, 2026-12-23)

The states below are the design. Where the built pages differ:

- **No store photo** on either page: Laravel has nowhere to keep it. It comes back when it does.
- **A store waiting, active or suspended** goes to Store settings, and so does a store that was just sent. The Overview still shows sample data.
- **Resend:** the changes are saved first, then the store is sent. The limit message gives the day and time.
- **Logo:** JPEG, PNG or WebP, 2 MB and 12 megapixels at most. Without a logo the square shows an icon, not the initials.
- **Store settings** also has a short status history. A rejected store is read-only there and links to "Fix and resend".
- **A page left open for a deleted store:** saving or resending changes nothing once another store is open. The page loads that one and says "This page was out of date, so nothing was saved." (Create store: "nothing was sent").
- **Delete:** also off for a store with payouts or balance entries. The dialog says "Your shopfront, {count} products, photos, coupons and subscribers are deleted for good. This can't be undone.", or "Your shopfront, coupons and subscribers are deleted for good. This can't be undone." without products. Its "Delete store" button stays on, and a wrong address shows "Type {slug} exactly as shown to confirm."
- **Already built,** although "Good to know" below still asks for them: the address check, color and typeface on `POST /api/stores`, the required description, the 20-character name and the delete request.

## Who sees Create store

| Person | What happens |
|---|---|
| Not signed in | Goes to sign in, then comes back here |
| Signed in, no store | Sees this page. If they chose a name, color and typeface when registering, these are filled in |
| Store waiting for review, active or suspended | Goes to the Overview |
| Store rejected | Sees Fix and resend, below |

## Fix and resend

The same page after a rejection, with these differences:

- Title: "Fix and resend your store". Text: "Change what's needed and send it for review again."
- A panel above the form with a 2px #b42318 outline and an icon. Title: "Your store wasn't approved". Text: the admin's reason, as they wrote it.
- All fields have the saved values. The button says "Send again".
- **Too many tries:** the button is disabled. "You've sent your store 3 times in 24 hours. You can send it again tomorrow at 2:15 PM." The limit of 3 in 24 hours is still a guess in the PRD.

**After sending:** go to the Overview, which shows the "Waiting for review" banner from brief 4.

## Fields and messages

| Field | Rule | Message |
|---|---|---|
| Store name | Required, up to 20 characters | Enter a name for your store. |
| Web address | Lowercase Latin letters, numbers and single hyphens, up to 80 characters | Use lowercase Latin letters, numbers and hyphens. |
| Web address | Not used by another store | This address is taken. Try petal-and-pumice-2. |
| Web address | Being checked | Checking… |
| Description | Required when creating a store | Tell shoppers what you sell. |
| Your own color | A color code such as #F4B6C2 | Enter a color code, like #F4B6C2. |
| Logo | 2 MB at most, an image file | logo.png is larger than 2 MB. Choose a smaller file. / logo.pdf is not an image. Choose an image file. |

- **The web address can't be changed after the store is created**, also not after a rejection. Show it locked there, with "Copy link".
- The web address follows the store name until the person edits it. For an Arabic name, suggest a Latin address and let them change it.
- The preview changes while typing. With no name yet, it says "Your Store".
- The text color and the tint are calculated from the chosen color (DESIGN.md, Store colors). They are never chosen by hand.

## Store settings states

- **Nothing changed:** the last bar says "All changes saved", without buttons
- **Saving, saved:** "Saving…", then the message "Store settings saved"
- **Leaving with changes:** title "Leave without saving?", buttons "Leave" and "Keep editing"
- **Web address:** locked. "Copy link" copies the whole link, with the message "Link copied".
- **No logo:** the square shows "CK" on #c8461e, with one button, "Add logo". Text: "Shoppers see your initials until you add a logo."
- **Logo uploading:** a progress bar over the square. The old logo stays until the new one is saved.
- **Waiting for review:** the status panel says "Waiting for review", "Shoppers will see your store once it is approved."
- **Suspended:** fields are read-only, the last bar and "Delete store" are hidden, and the status panel shows the reason

## Delete store

- **Store with orders:** the button is disabled, with: "Copper Kettle has orders, so it can't be deleted. Customers keep their order history."
- **Store without orders**, dialog:
  - Title: "Delete Petal and Pumice?"
  - Text: "Your shopfront, products, photos, coupons and subscribers are deleted for good. This can't be undone."
  - Field: "Type petal-and-pumice to confirm"
  - Buttons: "Delete store" (#b42318 fill, white text, disabled until the text matches), "Keep store"
- **Demo account:** the button is disabled, with: "This is a shared demo store, so it can't be deleted."

## Mobile

- **Create store:** one column: heading, "Your store", "Your look", the shopfront, what happens next, good to know. "Send for review" stays at the bottom. The typeface cards are in two columns.
- **Store settings:** one column: details, logo, shopfront preview, status, delete. The directory and bag previews are hidden. The last bar stays at the bottom while there are unsaved changes.
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout. The store name and description keep the script the vendor wrote them in. The web address and color code always read left to right. An Arabic store name uses Readex Pro in every typeface option (DESIGN.md), so say this next to the typeface cards when the name is Arabic.

| English | Arabic |
|---|---|
| Open your store | افتح متجرك |
| Set up your shopfront. Our team reviews every store before it opens. | جهّز واجهة متجرك. يراجع فريقنا كل متجر قبل أن يُفتح. |
| Your store, Your look | متجرك، مظهر متجرك |
| Store name | اسم المتجر |
| 16 of 20 characters | 16 من 20 حرفًا |
| Web address | عنوان الصفحة |
| This address is free. You can't change it later. | هذا العنوان متاح. لا يمكنك تغييره لاحقًا. |
| Description | الوصف |
| Color, Typeface | اللون، الخط |
| Your own color | لون من اختيارك |
| We choose a text color that stays readable on it. | نختار لون نص يبقى مقروءًا فوقه. |
| Your shopfront | واجهة متجرك |
| Opening soon | يفتح قريبًا |
| Your bag | كيس متجرك |
| In the street directory | في دليل الشارع |
| What happens next | ما الذي يحدث بعد ذلك |
| Send your store for review | أرسِل متجرك للمراجعة |
| Add your logo and products while you wait | أضِف شعارك ومنتجاتك أثناء الانتظار |
| We approve it and your shutter rolls up | نوافق عليه فيرتفع بابك الجرّار |
| One account can open one store. | يستطيع كل حساب أن يفتح متجرًا واحدًا. |
| No payment setup. CommerceHub collects the payments. | لا حاجة إلى إعداد الدفع. CommerceHub يستلم المدفوعات. |
| We keep 5% of each sale, before tax and shipping. | نحتفظ بنسبة 5% من كل عملية بيع، قبل الضريبة والشحن. |
| Send for review | أرسِل للمراجعة |
| Store settings | إعدادات المتجر |
| View store | اعرض المتجر |
| Store details | بيانات المتجر |
| Copy link | انسخ الرابط |
| The address can't be changed, so saved links keep working. | لا يمكن تغيير العنوان، فتبقى الروابط المحفوظة تعمل. |
| Link copied | تم نسخ الرابط |
| Logo | الشعار |
| Up to 2 MB. We never crop your logo. | حتى 2 ميغابايت. لا نقصّ شعارك أبدًا. |
| Replace logo, Remove | استبدِل الشعار، أزِله |
| Without a logo, shoppers see your initials. | من دون شعار، يرى المتسوّقون الأحرف الأولى من اسم متجرك. |
| Where shoppers see it | أين يراه المتسوّقون |
| Store status, Active | حالة المتجر، نشط |
| Shoppers can visit and buy. | يستطيع المتسوّقون الزيارة والشراء. |
| Delete store | احذف المتجر |
| You have unsaved changes | لديك تغييرات غير محفوظة |
| Discard, Save changes | تجاهل التغييرات، احفظ التغييرات |

The color and typeface names already exist in `app/translations/ar/home.json`, under `studio`. "Slab" is missing there.

## Good to know

**Sample data:** "Petal and Pumice" and Nadia are invented. Copper Kettle's approval date and logo are invented too; in the demo data it has no logo.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **A seller can delete a store that has no orders, payouts or balance entries.** The PRD says the demo seller can't delete theirs, so other sellers can. The database blocks the rest. The planned API has no request for it yet. Hide the panel until it exists.
- **The web address can't be changed.** The planned API (`PATCH /api/vendor/store`) doesn't take it, and shared links keep working.
- **"This address is free".** The planned API has no check while typing. It only refuses a taken address when the store is sent. Add a small check, or show the message only after sending.
- **Color and typeface on Create store.** `POST /api/stores` takes only the name, address and description. Save the logo, color and typeface with the other store requests right after it.
- **An approved store can be edited without a new review.** The PRD has no step from active back to review. An admin can suspend a store that misuses this.
- **The description is required.** The review team needs to see what the store sells, and the store directory shows it (US-DISC-02). The API must require it too.
- **A store name has 20 characters at most,** as in DESIGN.md. The API must use the same limit.

**Color and typeface** can be changed later in Store theme (V12, P1). Until that page exists, they can only be chosen when the store is created or resent.
