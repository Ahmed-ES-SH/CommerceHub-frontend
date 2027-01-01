# Build notes 17: Set a new password and Account settings

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

## Set a new password

- Build it from the same parts as Forgot password: `AuthPageHead`, `AuthCard`, `AuthCardTitle`, `PasswordField`, `AuthSteps`. The steps and their texts already exist under `auth.forgotPassword.steps`. New: a step can be done or current.
- The link is checked when the page opens. While checking, the card shows "Checking your link…" and no field.
- **Password rule:** at least 8 characters. Nothing else is asked for. The circle beside "At least 8 characters" is empty until the password is long enough, then it is filled with a check.
- The API asks for the password twice (`password_confirmation`). Send the same value twice. The "Show" button replaces the second field.
- A password manager must be able to fill and save it: use `autocomplete="new-password"`, and a hidden `username` field with the email.
- Focus starts in the password field.

**Errors next to the field**

| Case | Message |
|---|---|
| Empty | Enter a new password. |
| Too short | Use at least 8 characters. This one has {count}. |

**Saving:** the button says "Saving…" and can't be pressed twice.

**Password changed.** The card changes to:

- A check icon in a circle, and the title "Password changed"
- Text: "Sign in with your new password."
- Button, #ffc531: "Go to sign in"
- All three steps are done. Focus moves to the title.
- Every device that was signed in is signed out.

**Link expired, already used or broken.** The card changes to:

- A clock icon in a circle, and the title "This link doesn't work any more"
- Text: "Reset links work once, for 30 minutes. Ask for a new one and use it right away."
- Button, #ffc531: "Ask for a new link". It opens Forgot password.
- The email address is not shown. Step 1 is the current step again.
- The same card appears if the link runs out while the person is typing.

**Could not save:** above the button: "Your password wasn't changed. Check your connection and try again." The field keeps its content.

**Too many tries:** "Too many tries. Wait a minute, then try again."

## Account settings

The page needs sign in. A visitor goes to sign in first, then comes back here.

### Your details

| Field | Rule | Message |
|---|---|---|
| Name | Required, up to 120 characters | Enter your name. |
| Email | Required, a full address, up to 255 characters | Enter a full email address, like name@example.com. |
| Email | Used by another account | Another account uses this email. Enter a different one. |

- "Save details" is disabled until something changes.
- **Changing the email** asks for the password first. Title: "Change your email?" Text: "You'll sign in with {email} from now on." Field: "Current password". Buttons: "Change email", "Keep it". Wrong password: "This password is wrong. Try again."
- **After the change,** the new address works at once and counts as not confirmed. The app sends the same email with a code as after registering. Under the field: "Not confirmed yet. We sent a code to {email}." with the link "Confirm email". Arabic: «لم يتم تأكيده بعد. أرسلنا رمزًا إلى {email}.» and «أكِّد البريد». Shopping and selling work without confirming.
- Changing only the name needs no password.
- **Saving, saved:** "Saving…", then the message "Details saved". After an email change: "Email changed"
- **Leaving with changes:** title "Leave without saving?", buttons "Leave" and "Keep editing"
- Changing the name doesn't change orders that were already placed.

### Password

| Case | Message |
|---|---|
| Current password empty | Enter your current password. |
| Current password wrong | This password is wrong. Try again. |
| New password too short | Use at least 8 characters. |
| New password is the same as the old one | Choose a password that is different from the current one. |

- After saving: both fields are empty again, with the message "Password changed". This device stays signed in, the others are signed out.
- Under "Change password", a link "Forgot your current password?" opens Forgot password.

### Language

- Choosing a language works at once, without a button. The same page opens in that language, like the switch in the header. It is kept in the cookie and in the account.
- Message, in the new language: "CommerceHub is now in English"
- If the account couldn't be updated, the page still changes: "The language changed on this device, but we couldn't save it to your account."
- Text typed in the other panels but not saved yet: ask first, with "Leave without saving?"
- The two cards are one group of radio buttons. The word "العربية" carries `lang="ar"`.

### Your orders

- The number counts every order, and the second number counts different stores. One order: "1 order". One store: "orders from 1 store".
- The photos are from the latest orders, up to six. With fewer, show fewer and larger ones.
- **No orders yet:** "No orders yet" in large type, "Your orders from every store appear here.", and the button "Find a store".
- My orders is P1. If it isn't built yet, hide this panel and give "Your details" the full width.

### Open your own store

| Person | What the panel shows |
|---|---|
| No store yet | As designed. "Open a store" goes to Create store |
| Has a store | Title: the store's name. Text: "Change its name, logo and description in the seller dashboard." Button: "Go to seller dashboard". On the right, the store's own front |

The shopfronts take their looks from real stores of the home data; with none, the panel has no shopfronts. The seller's own front comes from the public store page, and is left out when there is none (plan 16, on `feat/final-check`, 2027-01-01).

### Demo accounts

- Name and language work as usual for the demo customer and seller. The demo admin changes nothing: saving a name answers with "This isn't allowed in the demo. Nothing was changed.", and choosing a language changes the page only and says so (plan 15, part B).
- Without a store, the "Open a store" panel says that this account can't open one and that the demo store owner account shows the seller's side (part B).
- Email and both password fields are disabled, and "Change password" is hidden. In their place: "This is a shared demo account, so its email and password can't be changed."
- If the API still answers `DEMO_RESTRICTED`, show the same text as a message and change nothing.

### Other states

- **Could not load:** "Your account didn't load. Try again." Button: "Try again"
- **Could not save:** "Your changes weren't saved. Check your connection and try again." The fields keep their content.

## Mobile

- **Set a new password:** one column: heading, card, steps, then the street. The shopfronts become 66px strips, as on the home page. "Save new password" has the full width.
- **Account settings:** one column: awning, details, password, language, orders, open a store. The two pills in the awning stay side by side. The language cards are one above the other below 480px, side by side from there.
- Fields and buttons are at least 48px tall. Nothing scrolls sideways.

## Arabic

Mirror both pages. Emails and passwords always run left to right, with their labels on the right. The language card "English" keeps its English word. The shutters and photos don't mirror.

| English | Arabic |
|---|---|
| Set a new password | عيّن كلمة مرور جديدة |
| Almost there. Choose a password you don't use anywhere else. | اقتربت من النهاية. اختر كلمة مرور لا تستخدمها في أي مكان آخر. |
| Your new password | كلمة مرورك الجديدة |
| For the account | للحساب |
| New password | كلمة المرور الجديدة |
| At least 8 characters | 8 أحرف على الأقل |
| Save new password | احفظ كلمة المرور الجديدة |
| Three or four unrelated words are easy to remember and hard to guess. | ثلاث كلمات أو أربع لا رابط بينها يسهل تذكّرها ويصعب تخمينها. |
| Checking your link… | جارٍ التحقق من الرابط… |
| Enter a new password. | اكتب كلمة مرور جديدة. |
| Use at least 8 characters. This one has {count}. | استخدم 8 أحرف على الأقل. عدد أحرفها الآن {count}. |
| Password changed | تم تغيير كلمة المرور |
| Sign in with your new password. | سجّل الدخول بكلمة مرورك الجديدة. |
| Go to sign in | اذهب إلى تسجيل الدخول |
| This link doesn't work any more | لم يعد هذا الرابط يعمل |
| Reset links work once, for 30 minutes. Ask for a new one and use it right away. | يعمل رابط الإعادة مرة واحدة خلال 30 دقيقة. اطلب رابطًا جديدًا واستخدمه فورًا. |
| Ask for a new link | اطلب رابطًا جديدًا |
| Your password wasn't changed. Check your connection and try again. | لم تتغيّر كلمة مرورك. تحقّق من اتصالك وحاول مرة أخرى. |
| Account settings, My orders | إعدادات الحساب، طلباتي |
| One account for every store on the street. | حساب واحد لكل متاجر الشارع. |
| Your details | بياناتك |
| Name, Email | الاسم، البريد الإلكتروني |
| Stores see this name on your orders. | ترى المتاجر هذا الاسم على طلباتك. |
| You sign in with this address. | تسجّل الدخول بهذا العنوان. |
| Save details, Details saved | احفظ البيانات، حُفظت البيانات |
| Your orders | طلباتك |
| 6 orders from 6 stores | 6 طلبات من 6 متاجر |
| See my orders | اعرض طلباتي |
| Password, Current password | كلمة المرور، كلمة المرور الحالية |
| Change password | غيّر كلمة المرور |
| This password is wrong. Try again. | كلمة المرور هذه غير صحيحة. حاول مرة أخرى. |
| Change your email? | تغيير بريدك الإلكتروني؟ |
| You'll sign in with {email} from now on. | ستسجّل الدخول من الآن بالعنوان {email}. |
| Change email, Keep it | غيّر البريد، أبقِه كما هو |
| Language | اللغة |
| We use it on every page and in the emails we send you. | نستخدمها في كل الصفحات وفي الرسائل التي نرسلها إليك. |
| Left to right, Right to left | من اليسار إلى اليمين، من اليمين إلى اليسار |
| CommerceHub is now in Arabic | أصبح CommerceHub بالعربية |
| Open your own store | افتح متجرك الخاص |
| Any account can open one store. Choose your color and lettering, then our team reviews it before it opens. | يستطيع كل حساب أن يفتح متجرًا واحدًا. اختر لونك وخطك، ثم يراجعه فريقنا قبل أن يُفتح. |
| Open a store, Opening soon | افتح متجرك، يفتح قريبًا |
| This is a shared demo account, so its email and password can't be changed. | هذا حساب تجريبي مشترك، لذلك لا يمكن تغيير بريده وكلمة مروره. |
| This isn't allowed in the demo. Nothing was changed. | هذا الإجراء غير متاح في النسخة التجريبية. لم يتغيّر شيء. |
| The language changed on this device only. The demo doesn't allow changing it on the account. | تغيّرت اللغة على هذا الجهاز فقط. النسخة التجريبية لا تسمح بتغيير لغة الحساب. |
| This demo account can't open a store. The demo store owner account shows the seller's side. | لا يمكن لهذا الحساب التجريبي فتح متجر. حساب صاحب المتجر التجريبي يعرض لك جانب البائع. |

"Show", "Hide" and the sign in link already exist in `app/translations/ar/auth.json`.

## Good to know

**Sample data:** Mona, her email and her orders are invented. Her six orders are the ones in brief 18.

**The PRD doesn't describe either page** (question 1 in the screens brief). It only says that demo accounts can't change their email or password, and that the language is kept in the account. The fields come from the screens brief.

**Missing in the API:**

- **A reset link can't be checked** before the new password is sent, so a link that no longer works shows up after "Save".
- **The language** is saved to the account since plan 15, part A. Name, email, password reset and password changes are connected.
- **Orders panel.** Nothing sends the count of orders and stores, or the photos.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **A new email address works at once,** after the current password is entered. Confirming it is offered but not required, because the PRD asks for no confirmed email to buy (US-AUTH-01).
- **Other devices are signed out after a password change.** Someone who knew the old password loses access. The API must delete the other sign-in tokens.

**Language and emails:** the PRD sends emails in the language the person last used. Switching in the header therefore changes the choice on this page too. They are one setting. Opening a page in the other language while signed in saves it as well, without a message. A demo login's language is saved only through the cards on this page, and the demo admin's not at all.

**No saved addresses** in this release: the PRD has them as P2. The panel with sample addresses is gone, and "Need a hand?" takes the full width.

**Not in the PRD:** "Your orders" and "Open your own store" on the settings page, the two pills in the awning, the tip about words, and the row of shopfronts on Set a new password. If the shopfronts look good there, add them to Forgot password too, so the two pages match.
