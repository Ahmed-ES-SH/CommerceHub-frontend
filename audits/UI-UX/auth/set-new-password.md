# Set a new password — `/{locale}/reset-password`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/reset-password?email=…&token=sample (and the `/ar` version, plus `/ar/reset-password` with no query) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (single-field form) · **Method:** see `../METHOD.md`

Looked only: nothing typed, "Save new password" not pressed. Three states were seen: "Checking your link…" (≈1.3s), the form (valid sample token) and "This link no longer works" (no token). The saved/success state was not reachable without submitting.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 4 | "Checking your link…" in a `status`; steps 1 and 2 turn into ticks once the link is valid; live requirement "At least 8 characters" with "Requirement not met yet" for screen readers |
| H2 Match system / real world | 3 | Plain language; "For the account …" names whose password is changing |
| H3 User control and freedom | 2 | Switching language drops the email and token and lands on "This link no longer works" (F1) |
| H4 Consistency and standards | 3 | Same family as Forgot password; doubled heading again (F2) |
| H5 Error prevention | 3 | Requirement checklist before submit, Show password; no confirm field (acceptable with Show) |
| H6 Recognition rather than recall | 4 | Account shown on the card; the hidden username field lets password managers save the right login |
| H7 Flexibility and efficiency | 3 | Field is auto-focused when the form appears |
| H8 Aesthetic and minimalist design | 3 | Clean card; doubled headings and a three-line help heading (F2, F3) |
| H9 Error recovery | 4 | Expired/invalid link state explains the 30-minute, one-use rule and offers one marigold "Request a new link" |
| H10 Help and documentation | 4 | Progress-aware steps plus a passphrase tip |
| **Total** | **33/40 (83%)** | **Good** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Labelled field, `status` while checking, `alert` slot, requirement text for AT; an unnamed textbox (the username helper) is exposed in the tree (F4) |
| Performance | 4 | Text and SVG; token check resolves in ~1.3s |
| Theming | 3 | Platform layer; kerb under the card; lightbulb tip on white is a new pattern but quiet |
| Responsive | 4 | At 500px the whole form and button fit the first screen |
| Implementation integrity | 3 | Strong state handling; language switch drops state (F1) |
| **Total** | **17/20** | **Excellent** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – fits one desktop screen, but ~100px of empty pavement under the card before the footer, and a doubled heading block (~120px) |
| R2 – photos on product and store cards | **Pass** (no cards; check marks, person and lightbulb icons are simple items) |

## Verdict
The best-built page in the auth set: it knows where you are in the flow (ticked steps), checks the link before showing the form, and has a clear dead-end recovery. It reads as CommerceHub through type, kerb and marigold. The one real fault is that changing language throws the link away.

## What works
- Three honest states: checking, form, link no longer works – each with its own heading and next step.
- Steps 1–2 become Night Ink ticks once the link checks out, so the help list doubles as a progress bar.
- "For the account …" chip plus the hidden username input: password managers save the new password to the right login.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | H3, Equal Languages | Header language switch | "عربي" / "EN" link to `/{other}/reset-password` without `email` and `token`. A person who opens the email link and switches language lands on "This link no longer works" and must request a new link. | Build the switch href from `usePathname()` + `useSearchParams()` (same fix as the stores page): `` `/${other}${pathWithoutLocale}${search ? `?${search}` : ''}` ``. Do it once in the shared `LanguageSwitch` so every page keeps its query. |
| F2 | P2 | H8, H4, R1 | Page head + card head | "Set a new password" + lede, then "Your new password" inside the card; step 3 is also "Set a new password". | Keep one heading: make the card heading the `h1` ("Set a new password") and drop the outer head block; the lede can sit under it as one line. |
| F3 | P3 | H8 | "How password reset works" | Display size, three lines on desktop; louder than the task. | Title scale for help panels: `text-xl font-semibold` (Familjen Grotesk). |
| F4 | P2 | WCAG 4.1.2 | Hidden username input | An unnamed textbox holding the account email appears in the accessibility tree. | Keep it for password managers but hide it from AT: `<input type="email" name="username" autoComplete="username" value={email} readOnly hidden />` (or `className="sr-only" tabIndex={-1} aria-hidden="true"`). Make sure the password field has `autoComplete="new-password"`. |
| F5 | P2 | R1 | Under the card (desktop) | ~100px empty pavement before the footer. **R1 overrides the 112px section spacing.** | `pb-16` on auth `<main>` (`pb-12` on phones). |
| F6 | P3 | H1 | Requirement row | The empty circle for an unmet rule reads as a radio button. | Use a small dash or ring with the text in Dusk Ink until met, then a filled check in Night Ink; keep the `sr-only` "Requirement not met yet"/"met" text. |

## Arabic / RTL
- Mirrors correctly: card on the right, steps on the left with ticks at the inline start, "إظهار" at the field's end, requirement row starting at the right ✓.
- The account email is isolated correctly inside "للحساب …" (no punctuation scramble) ✓.
- Lalezar headings, no tracking ✓; Western digits in "8 أحرف" and "30 دقيقة" ✓.
- Language switch loses the token (F1) – seen directly: `/ar/reset-password` without the query shows "لم يعد هذا الرابط يعمل".
- No overflow at 1440px.

## Mobile (500px)
- Heading fits one line; account chip, field, requirement, button and "Back to sign in" all visible in the first screen ✓.
- The help list follows the kerb with a two-line display heading; F3 trims it.
