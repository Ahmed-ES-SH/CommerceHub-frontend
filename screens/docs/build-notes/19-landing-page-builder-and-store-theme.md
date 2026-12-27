# Build notes 19: Landing page builder and Store theme

For the developer, **not for Stitch**. This is the content for the sections, states, mobile layout and Arabic text of these pages. No separate designs are needed.

## How the two pages connect

- The navigation item "Landing page" opens the builder. Its "Store theme" button opens Store theme, and "Back to landing page" leads back. "Landing page" stays the current item on both pages.
- Also add a text link "Change color and typeface" to Store settings, under "Where shoppers see it". Many sellers will look there first.
- **The builder has a draft, the theme doesn't.** Section changes are public only after "Publish". A new color or typeface is public as soon as it is saved, also on a page with unpublished sections.

## Section picker

"Add a section" opens a dialog with the title "Add a section". Each type is a card with a small drawing of the section, its name, one line and the button "Add". A new section goes below the selected one and is selected at once, with its form open and empty.

| Section | Text on the card |
|---|---|
| Hero | A large photo with your headline. Best at the top. |
| Featured products | Up to 8 products you pick, on display. |
| Categories grid | Links to the kinds of products you sell. |
| Banner | One short message across the page, with a button if you like. |
| Text and image | Tell your story, with or without a photo. |
| FAQ | Questions and answers that open and close. |
| Newsletter | Collect emails from shoppers who want your news. |
| All products | Everything you sell, with a category filter. |

- Every type can be used more than once. A page has at most 20 sections.
- With 20 sections, "Add a section" is disabled, with: "Your page has 20 sections, the most it can have. Remove one to add another."
- **All products** is `product_grid`, the eighth type.
- **"Text and image" without a photo** stands for the former `text` section.

## Forms for each section

Every field is plain text, and nothing is read as HTML. Count characters after removing spaces at both ends. The fields come from the backend's data model (`backend/specs/001-commercehub-platform/data-model.md`, StorePage).

| Section | Field | Saved as | Rule | Message |
|---|---|---|---|---|
| Hero | Headline | `heading` | Required, up to 80 | Enter a headline. |
| Hero | Short text | `subheading` | Required, up to 240 | Enter a short text. |
| Hero | Button label (optional) | `cta_label` | Up to 40 | See "Buttons and links" |
| Hero | Button link (optional) | `cta_href` | A page inside CommerceHub, up to 500 | See "Buttons and links" |
| Hero | Photo (optional) | `image_key` | One of the store's product photos | No message |
| Featured products | Heading | `heading` | Required, up to 60 | Enter a heading. |
| Featured products | Products | `product_ids` | 1 to 8 active products, in the seller's order | Choose at least one product. |
| Categories grid | Heading (optional) | `heading` | Up to 120 | Use 120 characters or fewer. |
| Categories grid | Categories | `category_ids` | 1 to 12 categories | Choose at least one category. |
| Banner | Text | `text` | Required, up to 200 | Enter a text. |
| Banner | Button label (optional) | `cta_label` | Up to 40 | See "Buttons and links" |
| Banner | Button link (optional) | `cta_href` | A page inside CommerceHub, up to 500 | See "Buttons and links" |
| Text and image | Heading (optional) | `heading` | Up to 120 | Use 120 characters or fewer. |
| Text and image | Text | `body` | Required, up to 2,000. A line break starts a new paragraph | Enter a text. |
| Text and image | Photo (optional) | `image_key` | One of the store's product photos | No message |
| Text and image | Photo side | `image_side` | Start or End. Shown only with a photo | No message |
| FAQ | Heading (optional) | `heading` | Up to 120 | Use 120 characters or fewer. |
| FAQ | Questions | `items` | 1 to 20 | Add at least one question. |
| FAQ | Question, Answer | `question`, `answer` | Both required. Question up to 200, answer up to 1,000 | Enter a question. / Enter an answer. |
| Newsletter | Heading | `heading` | Required, up to 60 | Enter a heading. |
| Newsletter | Text | `body` | Required, up to 240 | Enter a short text. |
| Newsletter | Button label | `button_label` | Required, up to 30 | Enter a label for the button. |

All products, with the rules from `storeSectionSchemas.ts`:

| Section | Field | Rule | Message |
|---|---|---|---|
| All products | Heading | Required, up to 60 | Enter a heading. |
| All products | Short text (optional) | Up to 200 | Use 200 characters or fewer. |
| All products | Show the category filter | On or off, on by default | No message |

- **One set of limits:** the form, Laravel and the storefront refuse the same things. Characters are counted by code point, so most emoji count as one.
- **Featured products has no short text.**
- **A Hero without a photo** shows the store's own photo, if it has one (only the sample stores do). Otherwise it shows no photo, only a band of the store's color above its texts, also in the previews.
- The text for too many characters is the same in every field: "Use 60 characters or fewer.", with that field's limit.
- **Categories** offers only the categories in which this store has active products. A category without products is hidden on the public page (build notes 16).
- **Photo side:** the API calls the sides `left` and `right`. Save Start as `left` and End as `right`, and treat them as start and end everywhere, so the layout mirrors in Arabic. The default is Start.
- **Choosing a photo** opens a dialog with all photos of the store's products. Title: "Choose a photo". Buttons: "Use this photo", "Cancel". Under the chosen photo: "Change photo", "Remove photo". There is no upload for page photos.
- FAQ questions have up, down and remove buttons, like the products in Featured products, and a button "Add a question". With 20 questions it is disabled, with: "You have 20 questions, the most a section can have."
- The Newsletter form shows this under its fields: "The email field and the agreement text are always the same: I agree to receive emails from Copper Kettle. Unsubscribe any time." A link "See your subscribers" leads to Subscribers.

### Buttons and links

Hero and Banner have the same two fields. The button shows only when both are filled in.

- The link is a path, saved without the language: `/s/copper-kettle/products/seconds-mug`. The page adds `/en` or `/ar` when it opens. Remove the site's address and the language when someone pastes a whole CommerceHub link.
- Small text under the field: "A page on CommerceHub, such as /s/copper-kettle/products/seconds-mug."
- Refuse other websites, also addresses that start with `//` or `/\`, because browsers open those as other websites. A link has at most 500 characters.

| Case | Message |
|---|---|
| A label without a link | Enter a link for the button, or remove its label. |
| A link without a label | Enter a label for the button, or remove its link. |
| Another website, or not a path | Use a link inside CommerceHub that starts with /. |

### Choose products

The dialog shows the store's active products, a search field, photos and checkboxes. Its title is "Choose up to 8 products". Buttons: "Use these products", "Cancel". When 8 are chosen, the others are disabled, with: "You've chosen 8. Remove one to add another."

## Editing the page

- Clicking a section in the list opens its form and scrolls the preview to it. Clicking it in the preview does the same. Links and buttons inside the preview do nothing.
- Moving works with the up and down buttons and by dragging the handle. After a move, focus stays on the same button, and a screen reader hears "Featured products, now 2 of 5".
- "Mobile" shows the preview 360px wide inside the same panel. It uses the same components as the public page.
- The draft saves itself one second after the last change. The bar says "Saving draft…", then "Draft saved at 3:40 PM".

| Bar | Title | Small text | Button |
|---|---|---|---|
| Changes not published | Shoppers can't see your latest changes yet | Draft saved at 3:40 PM. Last published on Dec 2, 2026. | Publish |
| Never published | Your page isn't published yet | Draft saved at 3:40 PM. | Publish |
| Nothing to publish | Shoppers see this version | Last published on Dec 12, 2026 at 3:42 PM. | None |
| Section with errors | Fix 1 section before you publish | Newsletter: Enter a label for the button. Your latest changes are saved after that. | Publish, disabled |
| Publishing | Publishing… | | Publish, disabled with a spinner |
| Draft not saved | Your last changes aren't saved | Check your connection. We keep trying. | Publish, disabled |
| Draft refused | Your last changes aren't saved | Banner wasn't accepted. Change it, then your latest changes are saved. | Publish, disabled |

- **A section with errors** has a #b42318 outline and an icon in the list, and the message next to its field. The whole draft is sent at once, so the server refuses all of it when one section has an error, and keeps the last correct version. A new section with empty required fields counts as an error too, but show its messages only after the seller leaves a field or selects another section. Leaving the page then asks: title "Leave with unsaved changes?", text "Newsletter has an error, so your latest changes aren't saved.", buttons "Leave", "Keep editing".
- **Published:** the message "Landing page published. Shoppers see it within a minute.", with a link "View store"
- **Publishing failed:** "Your page wasn't published. Shoppers still see the version from Dec 2. Try again." The button stays active.
- **Empty page:** the list says "Your page has no sections yet", "Add a Hero first. It is the first thing shoppers see." with a button "Add a section". The preview shows only the name band. "Publish" is disabled, with: "Add at least one section to publish."
- **Could not load:** "Your landing page didn't load. Try again." Button: "Try again"
- **A featured product was archived or deleted:** its row says "Shoppers can't see this product" with a warning icon. The public page skips it. A Featured products section with nothing left to show is skipped too.
- **A photo was deleted from its product:** the form says "This photo was deleted. Choose another one." The public page shows the section without a photo.
- **Store waiting for review:** building and publishing work. The message is "Landing page published. Shoppers will see it once your store is approved."
- **Store suspended:** everything is read-only. The forms and arrows and "Add a section" are disabled, there is no bar, and the store status banner explains why.

**When a save is refused:**

- **A section or field:** the section is marked in the list, its form says "This section wasn't accepted, so your latest changes aren't saved. Change it to try again.", and a named field has its own message. A refused pick says to change the products, categories or photo. The draft is sent again after a change.
- **Changed in another tab or on another device:** the bar gives way to "This page was changed in another tab or on another device. Changes you made here since then aren't saved.", with the button "Load the newest version". The page is read-only, and loading asks no question.
- **Suspended while the page is open:** "Your store is suspended, so your latest changes weren't saved. You can look at your page, but you can't change it."
- **The page shows a store that is gone:** it loads again with "This page was out of date, so nothing was saved. This is your store now." With no store left, it goes to Create store.

**Remove section** asks first:

- Title: "Remove Featured products?"
- Text: "Its texts are deleted from your draft. Shoppers still see it until you publish. Your products are not deleted."
- Buttons: "Remove section" (#b42318 fill, white text), "Keep section"

If the section was never published, leave out the sentence "Shoppers still see it until you publish."

## Store theme

- Every choice changes all previews at once. Nothing is public before "Save changes".
- The previews use the store's products on sale, and the texts of the "Text and image" and Newsletter sections in its draft. The shopfront shows products, else the store's own photo, else only its color.
- The form shows the color the seller chose, not the darkened one.
- **Color:** a code such as #C8461E, with or without the # sign. The small square opens the browser's color picker. When the code matches one of the seven circles, that circle is selected. Error: "Enter a color code, like #C8461E."
- **Typeface:** Condensed (Big Shoulders Display), Serif (Young Serif), Slab (Zilla Slab), Typewriter (Courier Prime), Rounded (Fredoka), Pixel (Silkscreen). The API accepts only the fonts on its list (`COMMERCE_FONTS`, by default the six keys from `storeFaces.ts`).
- **Calculated colors** (DESIGN.md, Store colors): text on the color is white when it reaches 4.5:1, otherwise #1b1a3a. Text on light areas is the color, darkened until it reaches 4.5:1 on the window glass and on #eef0f5. The window glass is 18% of the color in white. Only the chosen color and the typeface are sent to the API.

| Case | Text under "Text on your color" |
|---|---|
| White text | White, because it is easy to read here |
| Dark text, for example on Blush or Mustard | Dark, because it is easy to read here |

- **Text on light areas:** when the color is already dark enough, such as Navy, the line says "The same as your color".
- **Colors in the middle:** on a few colors, neither white nor #1b1a3a reaches 4.5:1. An example is a medium grey such as #7C7C7C. Make the color slightly darker until white reaches 4.5:1, and say under the field: "We made this color slightly darker, so your name stays readable."
- **Nothing changed:** the last bar says "All changes saved", without buttons
- **Saving, saved, failed:** "Saving…", then the message "Store theme saved", or "Your theme wasn't saved." with what to do. Both choices stay.
- **No answer:** "We got no answer, so your theme may not have been saved. Your choices are still here. Saving again is safe."
- **Color or typeface refused:** "We couldn't use this color or typeface, so your theme wasn't saved. Choose another one."
- **Suspended while the page is open:** "Your store was suspended, so nothing was saved." The page turns read-only and shows the saved look. The sentence stands at the top of the form and takes the focus.
- **Leaving with changes:** title "Leave without saving?", text "Your new color and typeface will be lost.", buttons "Leave", "Keep editing"
- **Store waiting for review:** the bar says "Shoppers see this look once your store is approved"
- **Store suspended:** read-only, without the last bar
- **No logo:** the name band shows only the store's name

## Mobile

- **Landing page builder:** two pills at the top switch between "Edit" and "Preview". "Edit" shows the list of sections. Tapping one opens its form on a full screen with "Back to sections". "Publish" stays at the bottom with one line above it: "Changes not published". Dragging is off, and the up and down buttons stay.
- **Store theme:** one column: the shopfront, color, typeface, calculated colors, the other previews. The bag and directory tiles are hidden. The shopfront stays at the top while scrolling, 160px tall. Typeface cards are in two columns. "Save changes" stays at the bottom.
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout. The up and down arrows don't change. In the preview, the layout is mirrored too, but the seller's texts stay as written, each in its own direction (`dir="auto"`). The color code and `/s/copper-kettle` always read left to right. An Arabic store name uses Readex Pro in every typeface, so say this next to the typeface cards when the name is Arabic: «الاسم العربي يظهر بالخط نفسه في كل الخيارات.» In English: "An Arabic name looks the same in every typeface."

| English | Arabic |
|---|---|
| Landing page | صفحة المتجر |
| The first page shoppers see at /s/copper-kettle | أول صفحة يراها المتسوّقون على /s/copper-kettle |
| Shoppers can't see your latest changes yet | لا يرى المتسوّقون تغييراتك الأخيرة بعد |
| Draft saved at 3:40 PM. Last published on Dec 2, 2026. | حُفظت المسودة في 3:40 م. آخر نشر في 2 ديسمبر 2026. |
| Publish | انشر |
| Landing page published. Shoppers see it within a minute. | نُشرت صفحة المتجر. يراها المتسوّقون خلال دقيقة. |
| Shoppers see this version | يرى المتسوّقون هذه النسخة |
| Sections, 5 on your page | الأقسام، 5 في صفحتك |
| Hero, Featured products, Categories grid | المقدمة، منتجات مختارة، شبكة الفئات |
| Banner, Text and image, FAQ | شريط إعلاني، نص وصورة، أسئلة شائعة |
| Newsletter | النشرة البريدية |
| Add a section | أضِف قسمًا |
| All products | كل المنتجات |
| Your page has 20 sections, the most it can have. Remove one to add another. | في صفحتك 20 قسمًا، وهو الحد الأقصى. احذف قسمًا لتضيف غيره. |
| Move up, Move down | انقل إلى أعلى، انقل إلى أسفل |
| Edit featured products | عدّل المنتجات المختارة |
| Heading, Headline, Short text | العنوان، العنوان الرئيسي، نص قصير |
| Text, Photo (optional) | النص، صورة (اختياري) |
| Photo side: Start, End | جهة الصورة: البداية، النهاية |
| Button label, Button link | نص الزر، رابط الزر |
| A page on CommerceHub, such as /s/copper-kettle/products/seconds-mug. | صفحة داخل CommerceHub، مثل /s/copper-kettle/products/seconds-mug. |
| Enter a link for the button, or remove its label. | أدخِل رابطًا للزر، أو احذف نصه. |
| Use a link inside CommerceHub that starts with /. | استخدم رابطًا داخل CommerceHub يبدأ بالرمز /. |
| Questions, Add a question | الأسئلة، أضِف سؤالًا |
| Choose a photo, Change photo, Remove photo | اختر صورة، غيّر الصورة، أزِل الصورة |
| 19 of 60 characters | 19 من 60 حرفًا |
| 4 of 8 chosen | اخترت 4 من 8 |
| Choose products | اختر المنتجات |
| Remove section, Keep section | احذف القسم، أبقِ القسم |
| Preview of your draft | معاينة المسودة |
| Desktop, Mobile | كمبيوتر، هاتف |
| Editing | قيد التعديل |
| Add at least one section to publish. | أضِف قسمًا واحدًا على الأقل لتتمكن من النشر. |
| Store theme | مظهر المتجر |
| Back to landing page | العودة إلى صفحة المتجر |
| The color and lettering on everything that carries your name | اللون والخط على كل ما يحمل اسم متجرك |
| Color, Your own color | اللون، لون من اختيارك |
| Any color works. We choose a text color that stays readable on it. | يصلح أي لون. نختار لون نص يبقى مقروءًا فوقه. |
| Typeface | الخط |
| Your shopfront, Your bag | واجهة متجرك، كيس متجرك |
| In the street directory | في دليل الشارع |
| Colors we work out for you | ألوان نحسبها لك |
| Your color, Text on your color | لونك، النص فوق لونك |
| White, because it is easy to read here | أبيض، لأنه سهل القراءة هنا |
| Text on light areas | النص فوق المساحات الفاتحة |
| A darker shade of your color | درجة أغمق من لونك |
| Window glass, A light tint of your color | زجاج الواجهة، درجة فاتحة من لونك |
| On your page | في صفحتك |
| Product card, Headings, Newsletter box | بطاقة المنتج، العناوين، صندوق النشرة |
| Shoppers see your new look as soon as you save | يرى المتسوّقون مظهرك الجديد فور الحفظ |
| Discard, Save changes | تجاهل التغييرات، احفظ التغييرات |
| Store theme saved | حُفظ مظهر المتجر |

The color and typeface names already exist in `app/translations/ar/home.json`, under `studio`. "Slab" is missing there: use «بزوائد عريضة».

## Good to know

**Data:** both pages show the seller's real store (`GET /api/vendor/store` and `GET /api/vendor/page`), and a failed read shows the error panel. `CatalogueSeeder` gives the sample stores their pages. The text "Two potters, one kiln" names Maren and Jo as the potters, while the sample owner is Karim Mansour. Change one of them before the demo is public.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **Eight section types:** the seven of the PRD and `product_grid`. Shoppers need the whole shelf, and the Categories grid filters it. The built `text` type is dropped, because "Text and image" without a photo does the same.
- **Names and limits** are the ones under "Forms for each section", the same in the form, the API and the storefront. Long headings don't fit the large lettering.
- **Section photos come from the store's own product photos.** Hero and Text and image save the key of one of them. There is no extra upload.
- **Required fields** are the ones in the tables above. The API must refuse the same ones.
- **The draft saves itself** one second after a change. The PRD says only that edits save to the draft.
- **Colors in the middle are made slightly darker,** until white text reaches 4.5:1 (DESIGN.md). Change `textOnColor()` too: today it uses #1b1a3a for them, with a contrast of only 3.7 to 4.5.
- **Endpoints.** The backend plan has them (`contracts/vendor.md`): `GET /api/vendor/page`, `PUT /api/vendor/page/draft`, `POST /api/vendor/page/publish`, and the theme through `PATCH /api/vendor/store`. The landing page ones aren't in `docs/APIs/api_v1.json` yet.

**Photos:** the built storefront shows products as line icons. The designs show photos, so agree on one before building the preview.

**Suggestions that aren't in the PRD:** clicking a section in the preview, the panel "Colors we work out for you", the three previews under "On your page", and the link from Store settings.

**For later:** undo, older versions of the page and "go back to the published version" aren't in the PRD. Publishing replaces the old version for good.
