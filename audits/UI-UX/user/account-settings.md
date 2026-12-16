# Account settings — `/{locale}/account`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/account (and `/ar/account`) · **Signed in as:** the site's demo shopper · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (shopper dashboard) · **Method:** see `../METHOD.md` · **Checked:** 2026-12-16

Nothing was saved. The language choice was not clicked, because it may save to the account.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | The demo note says why email and password can't change. |
| H2 Match system / real world | 3 | Plain labels and helper lines ("Stores see this name on your orders"). |
| H3 User control and freedom | 2 | The Language choice follows the page address, so it's unclear what is saved (F1). |
| H4 Consistency and standards | 2 | Disabled password fields look like normal fields; the disabled Save is a pale yellow with no reason given (F2). |
| H5 Error prevention | 3 | Save stays off until something changes. |
| H6 Recognition rather than recall | 3 | Order photos and the store promo are recognisable. |
| H7 Flexibility and efficiency | 3 | Short page; sign out is in the Account menu. |
| H8 Aesthetic and minimalist design | 2 | Stretched panels leave blank areas, and the orders panel repeats My orders (F3, F5). |
| H9 Error recovery | n/a | No error was triggered. |
| H10 Help and documentation | 3 | Each field says what it is used for. |
| **Total** | **24/36 (67%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Labelled fields and a radio group for language. The disabled fields' state isn't visible (F2). The "My orders / Account settings" switcher isn't a `nav` with `aria-current` (F6). |
| Performance | 3 | Six small photos. |
| Theming | 3 | Platform layer only, as it should be. |
| Responsive | 3 | Panels stack cleanly at 500px; the language cards stay side by side. |
| Implementation integrity | 3 | Clean; the demo lock is handled honestly. |
| **Total** | **15/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the Language panel is stretched with about 100px blank, the details card has empty space under Save, and the store promo band is tall |
| R2 – photos on product and store cards | **Pass** – the orders panel uses product photos; there are no store cards on this page |

## Verdict
A clear, friendly settings page that handles the demo account honestly. Two things need fixing: the Language setting seems to follow the address bar instead of a saved choice, and locked fields don't look locked.

## What works
- Each field says who sees it or why it's locked.
- The Language choice shows each language in its own script with its direction ("Left to right", «من اليمين إلى اليسار»).
- The Account menu shows the name, email and a demo note, with Sign out at the end.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | H3, H2 | Language | On `/en/account` English is ticked; on `/ar/account` Arabic is ticked. The setting seems to mirror the page address, yet it says it's used "on every page and in the emails we send you". The shopper can't tell what is saved. | Load the saved `user.locale` into the radio group, not the route locale. Save on change with a "Saved" status line, and say under the header switch that it changes this page only. If they differ, show "Your emails come in English" under the choice. |
| F2 | P2 | H4, WCAG 1.4.11 | Password fields, Save details | The disabled password fields have white backgrounds and full borders like live fields. The demo note sits under them. "Save details" is pale yellow with no reason. | For a locked section, put the note first, then show the fields with `disabled:bg-paper-2 disabled:text-muted disabled:border-dashed`, or hide the password form and show only the note. Give the disabled Save a hint: "Change your name to save". |
| F3 | P2 | R1 | Language panel | Stretched to the height of the Password card: about 100px blank under the two choices. | Use `items-start` on the grid, or move Language into the details card as a row. |
| F4 | P2 | H7 | Whole page | No saved addresses, no email preferences (there is an Unsubscribe page but no setting), no delete-account. | Add "Addresses" (saved shipping addresses used by checkout) and "Emails" (order updates on, offers on or off) sections. Put delete-account in a final, quiet danger section. |
| F5 | P3 | H8 | "Your orders" panel | It repeats My orders, and the photos aren't links. | Keep it small: last 3 orders as linked photos with their status, plus "See all orders". |
| F6 | P2 | WCAG 4.1.2 | "My orders / Account settings" switcher in the canopy | The current item is plain text, not a link with `aria-current="page"`, and it isn't in a labelled `nav`. | `<nav aria-label={t('account.sections')}>` with two `<Link>`s; the current one gets `aria-current="page"`. |
| F7 | P3 | R1 | "Open your own store" band | About 190px tall with three shutter drawings, on a settings page. | Turn it into a one-line row with the "Open a store" button, or show it only when the account has no store. |

## Arabic / RTL
- Mirrors correctly. The email field stays left-to-right ✓; the name field uses automatic direction ✓.
- Arabic is ticked on `/ar/account` (see F1).
- The Arabic page title is smaller than the English one, as on My orders.

## Mobile (500px)
- Panels stack: details, password, language, orders, store promo. Language cards stay side by side ✓.
- The password section is long for a locked feature on a phone; F2's "note only" option saves about 250px.

## Signed-out visit
- The account head appears, then the page jumps to sign-in. Redirect in `middleware.ts` before rendering, and say on the sign-in page "Sign in to manage your account".
