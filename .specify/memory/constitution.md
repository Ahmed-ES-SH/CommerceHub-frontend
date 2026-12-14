<!--
Sync Impact Report (remove before committing)
- Version change: template → 1.0.0
- Added principles: I to VII. All are taken from AGENTS.md, DESIGN.md and screens/docs/DECISIONS.md;
  nothing here is a new rule.
- Added sections: Technical Constraints, Workflow and Review
- Removed sections: none
- Follow-up: the owner confirms the ratification date
-->

# CommerceHub Frontend Constitution

`AGENTS.md` holds the full rules. This file lists the ones a plan is checked against. If the two
disagree, `AGENTS.md` wins and this file is corrected.

## Core Principles

### I. The Owner Decides

- No one runs a build until every screen in `screens/SCREENS-STATUS.md` is finished. Then the owner
  decides.
- No one installs or removes a package except the owner, who is given the exact command and the
  reason.
- Architecture, new dependencies, changed scope and deleted work MUST be approved first.

Rationale: the owner pays for every mistake here in time and tokens.

### II. Designs Are References, Not Code

- A page follows, in this order: `DECISIONS.md`, its build notes, its HTML design.
- Nothing from `screens/` is imported or pasted into `app/`.
- Every color is an existing token or a store color. Only L0 adds tokens, to `globals.css` and
  `DESIGN.md` together.

Rationale: the designs show one state, in English, at one width. The build notes hold the rest.

### III. Arabic and English Are Equal

- Every visible string MUST exist in both languages, written naturally in each.
- Layouts MUST use logical properties only, so Arabic mirrors.
- Names and text typed by people go in `<bdi>` or carry `dir="auto"`. Digits are Western.
- A screen is finished only after it was looked at in `/en` and `/ar`.

### IV. One Place for Everything

- Route folders hold only Next.js files. Each page has its own components folder.
- No page imports from another page's folder. Shared parts move to `<area>/shared/` or `global/`.
- Every file has at most 300 lines, split by responsibility and never by squeezing.

### V. The Server Owns the Truth

- The interface MUST NOT compute totals, balances, fees or permissions. It shows what it is given.
- The order, payment and delivery statuses are three separate values and are never merged.
- A missing page and a forbidden page look the same.
- Loading and errors never look like an empty or zero result.

Rationale: a wrong "$0.00" or "No orders yet" is worse than an error message.

### VI. Everyone Can Use It

- No status or error uses color alone. Each has an icon or text.
- Touch targets are at least 44px. Everything works with a keyboard, and focus is always visible.
- Nothing scrolls sideways at 360px.

### VII. Delegate the Build, Never the Judgment

- Pages are built by the agent at the level in `AGENTS.md`, from a written brief.
- L0 reads every diff line by line. An agent's own report is never proof.
- Two agents never edit the same file at the same time.

## Technical Constraints

- This Next.js version differs from what models were trained on. The matching guide in
  `node_modules/next/dist/docs/` MUST be read before code is written.
- One store at a time: no guest checkout and no checkout across stores.
- Out of scope: reviews, wishlists, messages, returns, partial refunds, staff accounts, bank
  details, other currencies, dark theme.

## Workflow and Review

1. L0 writes the brief: IDs, files in scope, files not to touch, acceptance criteria, light checks.
2. The agent builds and runs `npm run lint`, `npm run check:lines`, `npm run check:translations` and
   `npx tsc --noEmit`.
3. L0 reviews the diff with `clean-code-guard` and `test-guard`.
4. The owner looks at the page in `/en` and `/ar`.
5. The page and its row in `SCREENS-STATUS.md` land in the same commit.

Two failed reviews move a task up one level.

## Governance

- Every plan MUST contain a Constitution Check. A violation needs a written reason in the plan's
  Complexity Tracking table, or the plan changes.
- Amendments are proposed by anyone and approved by the owner. `AGENTS.md` changes in the same commit.
- Versions follow semantic versioning: MAJOR removes or redefines a principle, MINOR adds one, PATCH
  clarifies wording.

**Version**: 1.0.0 | **Ratified**: 2026-12-13 | **Last Amended**: 2026-12-13
