# Forgot password — `/{locale}/forgot-password`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/forgot-password (and `/ar/forgot-password`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (single-field form) · **Method:** see `../METHOD.md`

Looked only: nothing typed, "Send reset link" not pressed, so the sent/confirmation state and the error state could not be seen. They are judged from the markup.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 2 | No `alert` or `status` region in the form's tree (unlike Sign in and Create account), so the "link sent" and error messages may not be announced (F3) |
| H2 Match system / real world | 3 | Plain words; the three steps say how long the link lasts (30 minutes, works once) |
| H3 User control and freedom | 3 | "Back to sign in" right under the button |
| H4 Consistency and standards | 2 | Three headings for one task ("Reset your password", "Forgot password", "How password reset works"); dashed tip box again (F1, F4) |
| H5 Error prevention | 3 | One email field with `type=email` look; placeholder shows the format |
| H6 Recognition rather than recall | 3 | Steps make the next part (check your inbox) predictable |
| H7 Flexibility and efficiency | 3 | Demo-account tip points straight to the demo logins |
| H8 Aesthetic and minimalist design | 2 | Two ledes and two headlines say the same thing; a three-line display heading for a help list (F1) |
| H9 Error recovery | 2 | Not visible; no error region found in the tree (F3) |
| H10 Help and documentation | 4 | The how-it-works list is exactly the help this page needs |
| **Total** | **27/40 (68%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Labelled field ("Email address"), landmarks, `complementary` named by its heading; no live region for the result (F3) |
| Performance | 4 | Text only |
| Theming | 3 | Platform layer, kerb under the card ✓; dashed tip box drift (F4) |
| Responsive | 3 | Stacks cleanly; form fully visible in the first 900px at 500px wide |
| Implementation integrity | 3 | Matches the auth family; duplicated heading block suggests two components stacked |
| **Total** | **16/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the page fits one desktop screen, but ~110px of empty pavement sits under the card before the footer and the doubled heading/lede block adds ~140px of nothing new |
| R2 – photos on product and store cards | **Pass** (no cards; numbered step circles are simple items) |

## Verdict
On-brand and calm: Anybody headings, one marigold "Send reset link", the card on a Night Ink kerb. It just says everything twice. Strip the duplicate heading and lede and this is a model one-field page.

## What works
- One field, one marigold action, one way back – the right weight for the task.
- The step list states the rules people actually wonder about (link lasts 30 minutes, works once; saved bags stay).
- Demo-account tip anticipates the most likely visitor of a portfolio demo.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | R1, H8, H4 | Page head + card head | "Reset your password" + lede, then inside the card "Forgot password" + a second lede saying the same. ~140px of repeat before the field. | Keep one: drop the outer head block and make the card's heading the `h1` ("Reset your password"), with one lede. In code, remove the page-level `<header>` from `forgot-password/page.tsx` or the card's `<CardHeader>`. |
| F2 | P2 | H8 | End column heading | "How password reset works" is set in display size and wraps to three lines on desktop, louder than the task. | Use the title scale for help panels: `text-xl font-semibold font-sans` (Familjen Grotesk 600), not the Anybody headline. |
| F3 | P1 | H1, H9, WCAG 4.1.3 | Form | No `alert`/`status` element in the form's tree (Sign in and Create account have one). The sent and error messages may appear without being announced. | Add `<p role="status" aria-live="polite" className="text-sm">{sentMessage}</p>` and `<p role="alert" className="text-error-brick text-sm">{error}</p>` inside the form; on success, replace the form with the confirmation and move focus to its heading (`ref.focus()` with `tabIndex={-1}`). Never say whether the email exists. |
| F4 | P3 | DESIGN.md (dashed = empty state) | "Using a demo account?" box | Dashed Kerb Line outline used for a tip. | Plain block: `rounded-[14px] bg-white/60 p-5` or a single sentence under the steps. |
| F5 | P1 | R1 | Under the card (desktop) | ~110px of empty pavement between the kerb and the footer. **R1 overrides the 112px section spacing.** | `pb-16` (64px) on `<main>` for auth pages; `pb-12` on phones. |
| F6 | P3 | WCAG 1.4.3 (advisory) | Placeholder "you@storefront.com" | Placeholder text looks lighter than Dusk Ink; fine as a hint, but it must not be the only format cue. | Keep the visible label; set `placeholder:text-dusk-ink` so it meets 4.5:1 if it stays. |

## Arabic / RTL
- Mirrors correctly: form on the right, steps on the left with circles at the inline start, "العودة إلى تسجيل الدخول" link at the end of its line ✓.
- Lalezar headings without tracking ✓; Western digits in "30 دقيقة" ✓.
- The email placeholder stays English and left-aligned inside the LTR field – correct for an address.
- The Arabic card heading becomes a question ("نسيت كلمة المرور؟") while the page heading says "إعادة تعيين كلمة المرور" – the duplication (F1) is just as visible.
- No overflow at 1440px.

## Mobile (500px)
- Header collapses ✓. The card and button are fully visible in the first screen ✓.
- The Night Ink kerb overhangs the card by ~8px on each side, as designed.
- The help list follows with a two-line display heading; F2 would save ~60px.
