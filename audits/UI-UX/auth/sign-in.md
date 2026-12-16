# Sign in — `/{locale}/login`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/login (and `/ar/login`, `/en/login#demo-accounts`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (form) · **Method:** see `../METHOD.md`

Looked only: nothing was typed, the form was not submitted and no demo account was chosen. Error states are judged from the markup (an empty `alert` region and a `status` beside the button are in the tree).

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | `alert` region for errors and `status` beside the button are in place; the header's "Sign in" pill is not marked as the current page (F6) |
| H2 Match system / real world | 3 | "Step back onto the street" is on-brand; the plain heading "Sign in" sits right beside it, so nothing is lost |
| H3 User control and freedom | 3 | Show password, "Forgot password?", "Create an account", and an Esc-closable demo dialog |
| H4 Consistency and standards | 3 | Demo-account button borrows the empty-state dashed outline (F3); the page's `h1` is the tagline, not "Sign in" (F5) |
| H5 Error prevention | 3 | Labelled fields, Show password; required/autocomplete attributes not visible in the tree (inferred) |
| H6 Recognition rather than recall | 3 | Demo accounts list role, email and password together; "Use this account" saves typing |
| H7 Flexibility and efficiency | 4 | One-press demo accounts, deep link `#demo-accounts` opens the dialog on load, "Keep me signed in" |
| H8 Aesthetic and minimalist design | 3 | Clean two-panel layout; on phones the illustration and a second headline push the form below the first screen (F2) |
| H9 Error recovery | 3 | Error copy not visible without submitting; an `alert` region exists (not verified) |
| H10 Help and documentation | 3 | Demo accounts explain each role in one line |
| **Total** | **31/40 (78%)** | **Good** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Every field has a visible, associated label; cobalt focus ring (3px) on fields ✓; demo buttons' names read "Use this account : Shopper" (F4) |
| Performance | 3 | One large raster illustration above the fold on every visit; size/format not verified (F7, inferred) |
| Theming | 3 | Platform layer only; dashed cobalt "Try a demo account" box drifts from DESIGN.md (F3); painted English shop signs in the art (F1) |
| Responsive | 3 | Panels stack at 500px; dialog becomes a scrolling sheet; form starts ~500px down (F2) |
| Implementation integrity | 3 | Matches the auth pattern used across the site; small drifts only |
| **Total** | **15/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Pass** on desktop (both panels fill the 900px viewport; ~50px of pavement before the footer). **Partial** at 500px: ~230px illustration + a two-line headline before "Sign in" |
| R2 – photos on product and store cards | **Pass** (no product or store cards; the only icon is a simple "people" glyph on the demo button) |

## Verdict
Reads as CommerceHub: the awning scallops over the illustration, Anybody headings and one marigold "Sign in" make this unmistakably the same street. It is one of the better pages on the site. The weak spots are the illustration (a generic "Books / Gifts / Fashion / Home" street painted in English, not the six real stores) and small consistency drifts.

## What works
- One marigold action ("Sign in") in the region; everything else is a line or text link (Market Light Rule ✓).
- The demo-accounts dialog: role, one-line purpose, email, password and "Use this account" in one row each; opens from the footer link and from `#demo-accounts` on load; focus lands on the close button.
- Labels sit above fields, "Show" is a real button named "Show password", "Forgot password?" sits on the same row as "Keep me signed in".

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | Equal Languages, Two Layers | Start panel illustration | The raster street shows four generic shops lettered "Books", "Gifts", "Fashion", "Home" in English, also on `/ar`. They are not the six stores on the street and the painted English can't be translated. | Export the art without lettering (or with blank fascias) and overlay real store names as text: `<span dir="auto" className="absolute ...">` per fascia, or swap the image for a small composite of real store cover photos (`grid grid-cols-3 gap-2`, `next/image` `object-cover rounded-[8px]`). |
| F2 | P2 | R1, H8 | 500px layout | The illustration (≈230px) plus "Step back onto the street" + lede come before the form; the email field starts around 690px down a 900px screen. | Below `md`, hide the illustration and the tagline block (`hidden md:block` on the art; keep the lede as one line under "Sign in"), or shrink the art to a 96px banner (`h-24 object-cover`). The form should start in the first 300px on phones. |
| F3 | P3 | DESIGN.md (dashed outline = empty state only), Market Light | "Try a demo account" button | A dashed cobalt outline on an Awning Mist fill. DESIGN.md keeps the dashed line for empty states, and this blue block competes with the marigold "Sign in". | Make it a full-width line button: `h-11 rounded-full border-2 border-night-ink bg-transparent px-4 text-start` with the icon at `me-2`, and the sub-line as `text-sm text-dusk-ink`. |
| F4 | P2 | WCAG 2.5.3 / 4.1.2 | Demo dialog "Use this account" buttons | Accessible names read "Use this account : Shopper" (a stray space before the colon from the visually hidden span). | Render `Use this account<span className="sr-only"> as {role}</span>` (and the Arabic string with the role) instead of `": {role}"`. |
| F5 | P3 | H4, WCAG 1.3.1 | Heading outline | The `h1` is the tagline "Step back onto the street"; the form's "Sign in" is an `h2`. Screen-reader users jumping to `h1` don't land on the task. | Make "Sign in" the `h1`; render the tagline as `<p className="font-display ...">` (same look) or an `h2`. |
| F6 | P3 | H1, WCAG 4.1.2 | Header "Sign in" pill on this page | The pill points to the page you are on and shows no current state. | On `/login` add `aria-current="page"` and a filled style (`bg-night-ink text-white`), or hide the pill on auth routes. |
| F7 | P3 | Performance (inferred) | Illustration | A large painted raster above the fold on every sign-in. After a client-side redirect (e.g. from `/ar/account`) the panel showed as an empty grey block with only the tagline for a moment before the art arrived. | Give the panel a `bg-awning-mist` placeholder (`placeholder="blur"` with a tiny `blurDataURL`) and serve it through `next/image` with `priority`, `sizes="(min-width: 768px) 50vw, 100vw"` and AVIF/WebP; with F2 it loads only from `md`. |
| F8 | P3 | H8 | Demo dialog heading (desktop) | "Demo accounts" is set in display size and wraps to two lines in a 560px dialog, pushing the third account below the fold. | Use the headline token one step down in dialogs (`text-[clamp(1.6rem,2.6vw,2.2rem)]`, `max-w-none`) so it stays on one line. |
| F9 | P2 | H1, H2 | Sign-in reached by redirect (`/login?next=/en/orders`, `/account`, `/orders/CH-000123`) | Opening My orders, an order or Account settings while signed out lands here with no word about why; the page reads exactly like a fresh sign-in. | When `next` is set, show one line above the form: "Sign in to see your orders" / "…your account" (`text-dusk-ink`, map known `next` paths to copy keys in both message files), and keep `next` through "Create an account". |
| F10 | P2 | H3 | Language switch on `/login?next=…` | "عربي"/"EN" link to the bare `/ar/login`, dropping `next`, so after signing in the shopper lands on the default page instead of the order they wanted. | Same shared `LanguageSwitch` fix as on Set a new password: keep `useSearchParams()` in the switch href. |

## Arabic / RTL
- Mirrors correctly: form panel on the inline start (left in RTL), illustration on the end, labels right-aligned, "إظهار" at the field's inline end, checkbox before its label, "نسيت كلمة المرور؟" at the opposite end ✓.
- Lalezar headings with no tracking ✓; Readex Pro body ✓. The email field keeps its caret at the left (LTR input inside RTL), which is right for an address.
- Illustration lettering stays English (F1). The tagline mixes "CommerceHub" inside Arabic without visible scrambling.
- No overflow at 1440px.

## Mobile (500px)
- Header collapses to logo, "عربي", account icon, cart ✓.
- Panels stack; illustration first, then two headings, then the form (F2).
- Demo dialog becomes a near-full-screen sheet; each account stacks label over value, so the admin account needs a scroll. Use a two-column `grid grid-cols-[auto_1fr] gap-x-3` for Email/Password even on phones to save ~80px per account.
