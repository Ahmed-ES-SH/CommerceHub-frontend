# Build notes 24: Store emails

For the developer, **not for Stitch**. This is the content for the other versions, narrow screens and Arabic text of these emails, plus the two sign-in emails that reuse the same layout. No separate designs are needed.

The rules for tables, fonts, images, dark mode and sending are in [build notes 23](23-order-emails.md), under "Rules for mail apps". They apply here too.

## As built (plan 15, part A, not merged yet)

The emails are in `backend/resources/views/mail/`, and their texts in `backend/lang/{en,ar}/store_mail.php`. Where they differ from the designs and from the rest of this file, this section holds:

- **No pictures** in this release (plan 15, D5): no product photos, store logo, parcel or sign painter photo, and no awning. A store with a logo shows its initials too.
- **Approved:** without products, the window has a 160px square in the store's color with the initials and "Your window is ready for its first product." With products it shows neither photos nor a square. "Without products" means none, or only archived ones.
- **Approved, steps:** the landing page builder is built, so its step is always there. With a logo the logo step is left out, and the title is "Your first two steps".
- **An old "Fix and resend" link** opens Store settings when the store is no longer rejected, as Create store does since plan 05, not the Overview.
- **Rejected:** the square beside "What you sent us" is white, with the initials in the store's text color, with or without products.

## When they are sent

| Email | Sent when | Sent to |
|---|---|---|
| Store approved | An admin approves a store that was waiting for review | The store's owner |
| Store rejected | An admin rejects a store that was waiting for review | The store's owner |

- Both go out once per review. A store that is rejected, sent again and approved gets one email for each answer.
- **No email** when the store is sent for review, suspended or reactivated. The PRD doesn't list these. The dashboard banner from brief 4 shows them.
- The language is the owner's saved language, `users.locale`, not the language of the store's texts
- "Open dashboard" opens the Overview (V3). "Fix and resend" opens the edit and resubmit form (V2). A signed-out owner signs in first, then lands there.
- If the store was already sent again or approved when the owner clicks an old "Fix and resend" link, show the Overview

## Subject and preview lines

| Email | | English | Arabic |
|---|---|---|---|
| Store approved | Subject | Petal and Pumice is open on CommerceHub | متجرك Petal and Pumice مفتوح الآن على CommerceHub |
| | Preview | Your store was approved. Here are your first three steps. | تمت الموافقة على متجرك. إليك أول ثلاث خطوات. |
| | Preview, with a logo already added | Your store was approved. Here are your first two steps. | تمت الموافقة على متجرك. إليك أول خطوتين. |
| Store rejected | Subject | Loom & Ladder needs a change before it can open | يحتاج متجرك Loom & Ladder إلى تعديل قبل أن يُفتح |
| | Preview | See the reason from our team, fix it and send your store again. | اطّلع على السبب من فريقنا، وعدّل متجرك، ثم أرسِله مرة أخرى. |

## Store approved: other content

- **The shopfront** uses the store's name, color, tint, text color and typeface
- **Photos:** the first photo of up to three products that shoppers can see. With one or two products, divide the width between them.
- **No products yet:** replace the photos with a 160px square in the store's color with its logo or initials, and the line "Your window is ready for its first product." Step 1 becomes "Add your first product", with "Include photos, a price and how many you have." and the link "Add product".
- **Logo already added:** leave step 2 out, number the rest again and change the title to "Your first two steps"
- **Landing page builder (P1) not built yet:** leave step 3 out in the same way
- **No description:** leave the line out
- **The parcel photo** is one fixed picture for every store, so it must not show a product or a brand

## Store rejected: other content

- **The reason** is the admin's text, exactly as written. It can be long or in another language than the email, so give it its own direction and let the panel grow. Escape it, and keep its line breaks.
- The other texts never repeat or guess the reason, because it can be anything
- **Photo:** the first photo of the store's first product. Without products, show a square in the store's tint with its logo or initials.
- **No description:** the row says "Not filled in"
- **Already rejected before:** same email, with the newest reason only
- **The sign painter photo** is one fixed picture for every store
- Never name the admin who reviewed the store

## Plain-text versions

Text in braces is replaced by a full web address.

### Store approved, English

```text
Your store is open

Good news, Nadia. We approved Petal and Pumice. Shoppers can visit it and buy from it now.

Open dashboard: {overview page}
View store: {store page}

Your first three steps
1. Check your products. Each one needs photos, a price and the number you have in stock. {products page}
2. Add your logo. Without one, shoppers see your store's initials. {store settings page}
3. Build your landing page. Choose the sections shoppers see first. {landing page builder}

How you get paid
5%: our fee on each sale, before tax and shipping.
7 days: your share of each sale stays on hold. Then it is ready to be paid out.

No payment setup
CommerceHub collects the payments and records every payout on your Balance page. We never ask for your bank details.

You get this email because you opened a store on CommerceHub.
CommerceHub is a portfolio demo. Payments run in Stripe test mode, so no real money moves.
```

### Store approved, Arabic

```text
متجرك مفتوح الآن

خبر سار يا Nadia. وافقنا على متجرك Petal and Pumice. يستطيع المتسوّقون زيارته والشراء منه من الآن.

افتح لوحة التحكم: {overview page}
اعرض المتجر: {store page}

أول ثلاث خطوات
1. راجع منتجاتك. يحتاج كل منتج إلى صور وسعر والكمية المتوفرة. {products page}
2. أضِف شعارك. من دونه، يرى المتسوّقون الأحرف الأولى من اسم متجرك. {store settings page}
3. ابنِ صفحة متجرك. اختر الأقسام التي يراها المتسوّقون أولًا. {landing page builder}

كيف تحصل على أرباحك
5%: عمولتنا على كل عملية بيع، قبل الضريبة والشحن.
7 أيام: تبقى حصتك من كل عملية بيع معلّقة، ثم تصبح جاهزة لصرفها لك.

لا حاجة إلى إعداد الدفع
CommerceHub يستلم المدفوعات ويسجّل كل مبلغ يُصرف لك في صفحة الرصيد. لا نطلب منك بياناتك البنكية أبدًا.

وصلتك هذه الرسالة لأنك فتحت متجرًا على CommerceHub.
CommerceHub مشروع تجريبي ضمن معرض أعمال. يعمل الدفع في وضع الاختبار من Stripe، فلا يتحرك أي مبلغ حقيقي.
```

### Store rejected, English

```text
Your store isn't approved yet

Hi Mateo. Thank you for sending us Loom & Ladder. Something needs to change before it can open. You can fix it and send it again.

Reason from our team
"The description doesn't say what you sell. Please add a few words about your products."
Reviewed on Dec 9, 2026

Fix and resend: {edit and resubmit page}

What you sent us
Store name: Loom & Ladder
Web address: /s/loom-and-ladder
Description: A small family workshop.

How to open your store
1. Change what our team asked for. Everything you filled in is saved.
2. Send your store again. It goes back to our team for review.
3. We email you the answer. Once it is approved, shoppers can visit and buy.

Get your shelves ready
You can already add products, photos and your logo. They are ready when your store opens.

You get this email because you sent a store for review on CommerceHub.
CommerceHub is a portfolio demo. Payments run in Stripe test mode, so no real money moves.
```

### Store rejected, Arabic

```text
لم نوافق على متجرك بعد

مرحبًا Mateo. شكرًا لإرسال متجرك Loom & Ladder. يحتاج إلى تعديل قبل أن يُفتح. يمكنك إصلاحه وإرساله مرة أخرى.

السبب من فريقنا
"The description doesn't say what you sell. Please add a few words about your products."
تمت المراجعة في 9 ديسمبر 2026

عدّل وأعِد الإرسال: {edit and resubmit page}

ما أرسلته إلينا
اسم المتجر: Loom & Ladder
عنوان الصفحة: /s/loom-and-ladder
الوصف: A small family workshop.

كيف يُفتح متجرك
1. عدّل ما طلبه فريقنا. كل ما كتبته محفوظ.
2. أرسِل متجرك مرة أخرى. يعود إلى فريقنا للمراجعة.
3. نرسل إليك النتيجة بالبريد. بعد الموافقة، يستطيع المتسوّقون الزيارة والشراء.

جهّز رفوفك
يمكنك من الآن إضافة المنتجات والصور والشعار. ستكون جاهزة عندما يُفتح متجرك.

وصلتك هذه الرسالة لأنك أرسلت متجرًا للمراجعة على CommerceHub.
CommerceHub مشروع تجريبي ضمن معرض أعمال. يعمل الدفع في وضع الاختبار من Stripe، فلا يتحرك أي مبلغ حقيقي.
```

## Two sign-in emails that reuse this layout

SCREENS-BRIEF question 6: the PRD doesn't list these two emails, but the built auth pages need them. They have no design of their own. Use the same frame:

1. Top bar, with "Your account" at the end, and the awning strip
2. Solid #2234c9 band with the heading, one line of text and, for the password reset, the #ffc531 button
3. One #dfe3ff band with the code or the facts
4. The footer, without the sentence about payments

Both follow the language of the page where the person asked for the email.

### Password reset

Sent when someone asks for it on Forgot password, and only if an account uses that address. The page shows the same message in both cases.

| | English | Arabic |
|---|---|---|
| Top bar | Your account | حسابك |
| Subject | Set a new password for CommerceHub | عيّن كلمة مرور جديدة لحسابك في CommerceHub |
| Preview | The link works once, for 30 minutes. | يعمل الرابط مرة واحدة، خلال 30 دقيقة. |
| Heading | Set a new password | عيّن كلمة مرور جديدة |
| Text | Someone asked to reset the password of your CommerceHub account. If it was you, choose a new one. | طلب أحدهم إعادة تعيين كلمة مرور حسابك في CommerceHub. إذا كنت أنت، فاختر كلمة مرور جديدة. |
| Button | Set a new password | عيّن كلمة مرور جديدة |
| Light blue band | The link stays valid for 30 minutes and works once. If it wasn't you, ignore this email. Your password stays the same. | يبقى الرابط صالحًا 30 دقيقة ويعمل مرة واحدة. إذا لم تكن أنت، فتجاهل هذه الرسالة. لن تتغيّر كلمة مرورك. |
| Under the button | Button not working? Copy this address into your browser: {link} | الزر لا يعمل؟ انسخ هذا العنوان إلى متصفحك: {link} |
| Footer | You get this email because someone asked to reset the password of this account. | وصلتك هذه الرسالة لأن أحدهم طلب إعادة تعيين كلمة مرور هذا الحساب. |

### Email verification

Sent after registration, and again with "Resend code".

| | English | Arabic |
|---|---|---|
| Top bar | Your account | حسابك |
| Subject | Your CommerceHub verification code | رمز التحقّق من CommerceHub |
| Preview | Enter the code within 15 minutes. | أدخل الرمز خلال 15 دقيقة. |
| Heading | Verify your email | أكّد بريدك الإلكتروني |
| Text | Enter this code on the Verify email page. | أدخل هذا الرمز في صفحة تأكيد البريد الإلكتروني. |
| Light blue band | The 6 digits, in 56px type on one white panel. Under them: "The code expires after 15 minutes." | الأرقام الستة، وتحتها: "تنتهي صلاحية الرمز بعد 15 دقيقة." |
| Small text | Never share this code. If you didn't create an account, ignore this email. | لا تشارك هذا الرمز مع أحد. إذا لم تنشئ حسابًا، فتجاهل هذه الرسالة. |
| Footer | You get this email because this address was used to register on CommerceHub. | وصلتك هذه الرسالة لأن هذا العنوان استُخدم للتسجيل في CommerceHub. |

- The code is one piece of selectable text, not six boxes, so it can be copied. It reads left to right in Arabic too.
- This email has no button, because the page where the code goes is already open
- A new code makes the old one stop working

The plain-text versions are the same texts from top to bottom, with the link or the code on its own line.

## Mobile

- The same fluid table as in build notes 23: 640px at most, 20px side padding on narrow screens, tested at 360px
- **Store approved:** the store name shrinks to 34px and may take two lines. The three photos stay side by side and get smaller. "View store" moves under the web address. "5%" and "7 days" stack, and the parcel photo sits above its text.
- **Store rejected:** the reason is 22px. The store photo sits above its details. The sign painter photo sits above the dark cell.
- The number squares are 48px and stay beside their text
- "Open dashboard" and "Fix and resend" take the full width, at least 48px tall
- The verification code is 44px and stays on one line

## Arabic

Use the right-to-left template from build notes 23. Number squares, photos and the logo start on the right. Store names, descriptions, web addresses and the admin's reason keep their own script and direction. An Arabic store name uses Readex Pro, with Tahoma as the fallback.

The plain-text versions above hold most of the Arabic. The remaining texts:

| English | Arabic |
|---|---|
| Store approved (top bar) | تمت الموافقة على المتجر |
| Store review (top bar) | مراجعة المتجر |
| Open dashboard | افتح لوحة التحكم |
| View store | اعرض المتجر |
| Go to products | اذهب إلى المنتجات |
| Go to store settings | اذهب إلى إعدادات المتجر |
| Go to landing page | اذهب إلى صفحة المتجر |
| Your window is ready for its first product. | واجهتك جاهزة لأول منتج. |
| Add your first product | أضِف أول منتج |
| Include photos, a price and how many you have. | أضِف الصور والسعر والكمية المتوفرة. |
| Add product | أضِف منتجًا |
| Your first two steps | أول خطوتين |
| Fix and resend | عدّل وأعِد الإرسال |
| Not filled in | لم يُكتب |
| Your dashboard | لوحة التحكم |

**Alt texts:** product photos use the product's name. "Hands wrapping a parcel" and "A hand painting a shop sign" only decorate, so their alt text is empty. The store name is always real text, never part of a picture. A logo uses the store's name as alt text.

**Fallback fonts for these two stores:** Young Serif falls back to Georgia. The store's color band still makes the name look like its own sign.

**Dark mode:** check the #f4b6c2 band first. Some apps darken light colors and leave the text dark, so set both the band color and the #4a1b28 text color on the same cell.

## Good to know

**Sample data:** Nadia, Mateo and their stores are invented. In the admin briefs, Petal and Pumice is still waiting for review on Dec 12. This email shows what Nadia gets once it is approved. Mateo's email is the one from Dec 9. He sent the store again on Dec 11. His first description, "A small family workshop.", is invented.

**Button name:** the email says "Fix and resend", the same as the dashboard banner (build notes 4) and the title of the form (build notes 8).

**Limit of 3 resubmissions in 24 hours:** it is still a guess in the PRD, so the email doesn't mention it. The form explains it when it matters.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **What a rejected seller can do.** A rejected seller can still add products and a logo. The PRD makes only a suspended store read-only.
- **Suspension and reactivation emails.** None are sent, because the PRD lists none. A suspended seller only finds out in the dashboard, so an email is worth adding later.
- **Demo accounts, sender and replies:** the same as in build notes 23

**Suggestions that aren't in the PRD:** "How you get paid", "No payment setup", "What you sent us" and "Get your shelves ready". They repeat facts that the PRD has, and they fill the email with something useful.

**Sign-in emails:** the 30 minutes and the 15 minutes come from the texts of the built pages (`app/translations/en/auth.json`). The backend must use the same limits. Verification isn't required to buy (PRD, US-AUTH-01).
