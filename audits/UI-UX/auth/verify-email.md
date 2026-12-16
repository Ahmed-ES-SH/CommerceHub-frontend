# Verify email — `/{locale}/verify-email`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/verify-email (and `/ar/verify-email`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (code entry) · **Method:** see `../METHOD.md`

Looked only: no digits typed, neither "Verify email" nor "Resend code" pressed (Resend would send a message). Error, resend-cooldown and success states are judged from the markup: a `status` region sits beside "Resend code"; no `alert` region is in the form.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 2 | The page never says which address the code went to ("to your email"); no visible resend cooldown or timer (F1, F5) |
| H2 Match system / real world | 3 | Plain steps; "Codes expire after 15 minutes" |
| H3 User control and freedom | 2 | "Change email address" sends you to the Create account page, which starts sign-up over (F2) |
| H4 Consistency and standards | 3 | Same auth family; doubled heading again ("Check your inbox" + "Verify email") (F3) |
| H5 Error prevention | 3 | Six labelled digit boxes; paste support promised in the help copy; `one-time-code` autocomplete not visible (inferred, F6) |
| H6 Recognition rather than recall | 2 | Without the address on screen, people with two inboxes must guess where to look (F1) |
| H7 Flexibility and efficiency | 3 | Paste into the boxes is promised; step 3 says verification is optional for shopping and selling |
| H8 Aesthetic and minimalist design | 3 | Calm; doubled heading and a dashed tip box (F3, F7) |
| H9 Error recovery | 2 | No `alert` region in the form for a wrong or expired code (F4) |
| H10 Help and documentation | 4 | "Nothing in your inbox?" covers spam folders and resend |
| **Total** | **27/40 (68%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 2 | Digit boxes are named "Digit 1 of 6"… in a labelled group ✓, but their borders are very pale (fails 3:1 non-text contrast, F8) and there is no error alert (F4) |
| Performance | 4 | Text only |
| Theming | 3 | Platform layer; the digit boxes use Kerb Line borders while every other field uses a darker border (F8) |
| Responsive | 4 | Six boxes fit at 500px; card and both buttons in the first screen |
| Implementation integrity | 3 | Matches the family; RTL digit order likely reversed (F9) |
| **Total** | **16/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – fits one desktop screen; ~95px of empty pavement under the card, ~50px empty band inside the card under "Resend code" (reserved status line), and the doubled heading block |
| R2 – photos on product and store cards | **Pass** (no cards; numbered circles only) |

## Verdict
On-brand and clear, with honest help copy ("You can shop and sell without waiting for confirmation"). It misses the one fact this page exists to show, the address the code went to, and its recovery paths (wrong address, wrong code) are weaker than the rest of the auth set.

## What works
- Six digit boxes with accessible names "Digit n of 6" inside a group labelled "Verification code".
- One marigold "Verify email", one line "Resend code", one text link – a clean action hierarchy.
- Step 3 removes pressure: confirming is optional for shopping and selling.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | H1, H6 | Card head | "We sent a 6-digit verification code to your email" – the address isn't shown. | Pass the address from sign-up (session or a signed query) and show it like Set a new password does: an account chip `rounded-[14px] bg-pavement px-4 py-3` with "Sent to <bdi>{email}</bdi>", `dir="ltr"` on the address. |
| F2 | P2 | H3 | "Change email address" | Links to `/register`, which starts a new account instead of editing this one's address. | Inline edit: a button that swaps the chip for an email field + "Send code" (`flex gap-2`), or link to `/account#email` when signed in. |
| F3 | P2 | H8, H4, R1 | Page head + card head | "Check your inbox" + lede, then "Verify email" + a second lede saying the same. | Keep one `h1` ("Check your inbox") on the card with one line of copy; remove the outer head block. |
| F4 | P1 | H9, WCAG 4.1.3 / 3.3.1 | Form | No `alert` region for a wrong or expired code (only a `status` for resend). | Add `<p role="alert" id="code-error" className="text-error-brick text-sm">` and `aria-describedby="code-error"` + `aria-invalid` on the group's inputs when wrong; on expiry, say so and focus "Resend code". |
| F5 | P2 | H1 | "Resend code" | No cooldown or timer is visible; repeated presses may send several mails. | After a send, disable for 30s and show "Send again in 0:30" (tabular nums) in the button; announce "New code sent" in the existing `status`. |
| F6 | P3 | H5 (inferred) | Digit boxes | `autocomplete="one-time-code"` and numeric keyboard not visible in the tree. | First box: `autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]*"`; handle paste of 6 digits into the group. |
| F7 | P3 | DESIGN.md (dashed = empty state) | "Nothing in your inbox?" | Dashed outline used for a tip. | Plain text block under the steps, or `rounded-[14px] bg-white/60 p-5`. |
| F8 | P1 | WCAG 1.4.11 | Digit boxes | Borders look like Kerb Line (#d3d6e3) on white, about 1.4:1, below the 3:1 needed for input boundaries; other fields on the site use a darker line. | Use the same field border as the other forms (`border-[1.5px] border-dusk-ink/70` or `border-night-ink/40` ≥3:1), cobalt on focus. |
| F9 | P2 | DESIGN.md (numerals don't mirror), Equal Languages | `/ar` digit boxes | The group mirrors, so "Digit 1 of 6" sits at the right in Arabic (DOM order), while the code in the email reads left to right. | `dir="ltr"` on the digit group (`<div role="group" dir="ltr" className="flex gap-2">`) so the order matches the printed code in both languages. |
| F10 | P2 | R1 | Under the card / inside the card | ~95px empty pavement before the footer, ~50px empty band under "Resend code". | `pb-16` on auth `<main>`; render the resend `status` line with `min-h-0` and only take space when it has text. |

## Arabic / RTL
- Mirrors correctly: card on the right, steps on the left with circles at the inline start, link at the line's end ✓.
- Lalezar headings, no tracking ✓; Western digits in "6 أرقام" and "15 دقيقة" ✓; «أعِد إرسال الرمز» uses Arabic guillemets per DESIGN.md ✓.
- Digit boxes likely run right-to-left (F9).
- No overflow at 1440px.

## Mobile (500px)
- Heading on one line; all six boxes (≈60px each) fit in one row; both buttons and the link visible in the first screen ✓.
- Help list follows with a two-line display heading.
