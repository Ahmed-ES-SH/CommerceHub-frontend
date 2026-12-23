---
name: CommerceHub
description: A high street of independent stores under one cobalt awning, each lettered in its own type.
colors:
  awning-cobalt: "#2234c9"
  awning-cobalt-deep: "#1a2aa8"
  awning-stripe: "#2b3fd8"
  awning-mist: "#dfe3ff"
  marigold: "#ffc531"
  marigold-deep: "#f5b80f"
  pavement: "#eef0f5"
  pavement-deep: "#e1e4ee"
  canvas-white: "#ffffff"
  kerb-line: "#d3d6e3"
  night-ink: "#1b1a3a"
  dusk-ink: "#5a5878"
  ink-raised: "#2a2852"
  ink-line: "#4a4878"
  ink-mist: "#c9cbe0"
  ink-haze: "#a9abc6"
  ink-light: "#e4e5f2"
  ink-rule: "#34325e"
  error-brick: "#b42318"
typography:
  display:
    fontFamily: "Anybody, Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 4.9vw, 4.4rem)"
    fontWeight: 880
    lineHeight: 0.9
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "Anybody, Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.3rem)"
    fontWeight: 850
    lineHeight: 0.95
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 122"
  tool-title:
    fontFamily: "Anybody, Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 2.4vw, 2.2rem)"
    fontWeight: 850
    lineHeight: 1.05
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 700
    lineHeight: 1
  display-arabic:
    fontFamily: "Lalezar, Readex Pro, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 4.6vw, 4.1rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0"
  headline-arabic:
    fontFamily: "Lalezar, Readex Pro, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.7vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0"
  tool-title-arabic:
    fontFamily: "Lalezar, Readex Pro, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.25vw, 2.05rem)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0"
  body-arabic:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "0"
rounded:
  plinth: "4px"
  tag: "6px"
  fascia: "8px"
  well: "14px"
  panel: "20px"
  full: "999px"
spacing:
  hairline: "4px"
  tight: "8px"
  street: "12px"
  gutter: "28px"
  grid: "22px"
  section: "64px"
  section-phone: "48px"
components:
  button-accent:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.night-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0 22px"
    height: "46px"
  button-accent-hover:
    backgroundColor: "{colors.marigold-deep}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "38px"
  button-line-hover:
    backgroundColor: "{colors.night-ink}"
    textColor: "{colors.canvas-white}"
  button-line-small:
    backgroundColor: "transparent"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.full}"
    padding: "0 13px"
    height: "34px"
  search-field:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.full}"
    padding: "5px 5px 5px 18px"
    height: "54px"
  quick-chip:
    backgroundColor: "rgba(255, 255, 255, 0.12)"
    textColor: "{colors.canvas-white}"
    rounded: "{rounded.full}"
    padding: "3px 12px"
  header:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.night-ink}"
    height: "72px"
    padding: "0 28px"
  cart-count:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.full}"
    height: "24px"
    padding: "0 7px"
  store-fascia:
    rounded: "{rounded.fascia}"
    padding: "0 18px"
    height: "56px"
  window-tag:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.tag}"
    padding: "10px 11px 11px"
  product-well:
    rounded: "{rounded.well}"
  match-pill:
    backgroundColor: "{colors.night-ink}"
    textColor: "{colors.canvas-white}"
    rounded: "{rounded.full}"
    height: "28px"
    padding: "0 8px"
  toast:
    backgroundColor: "{colors.night-ink}"
    textColor: "{colors.canvas-white}"
    rounded: "{rounded.full}"
    padding: "12px 18px"
  studio-panel:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.canvas-white}"
    rounded: "{rounded.panel}"
    padding: "30px"
---

# Design System: CommerceHub

Reference build: `design-drafts/home-draft-6-high-street.html`. When this document and the reference build disagree, fix whichever is wrong; do not let them drift. One known difference: the header, the logo and the footer were redesigned in the app on 2026-12-15, and this document describes the app.

## Overview

**Creative North Star: "The High Street"**

CommerceHub is one street of independent shops under a single cobalt awning. The platform owns the street: the awning, the pavement, the kerb, the search and the checkout rules. Every store owns its shopfront: its color, its typeface, its window and its bag. A shopper walks the street, looks in windows, and leaves with one bag per store, because every store checks out on its own.

The system runs on two layers that never mix. The **platform layer** is cobalt, marigold, Night Ink and cool pavement grey, set in Anybody (wide, heavy) for display and Familjen Grotesk for everything a person reads or clicks. The **store layer** is each store's own color and its own typeface, and it appears only on things that store owns. The page is loud in one place, the hero street, and quiet everywhere else. Sections below the hero are plain pavement, ink rules and generous space; their color comes only from the stores they show.

One physical material carries every state change: the roll-up shutter. Shutters roll up when the street opens, come down on a store with nothing for your search, and pass down and up like a blind when a window changes. Objects stand on a Night Ink kerb rather than floating on shadows. The look is a real street, made with care, not cute. It rejects the cream-and-serif "artisan" marketplace, the grey SaaS dashboard, and identical rounded cards in a grid.

**Key Characteristics:**
- A cobalt awning with vertical stripes and a scalloped edge carries the headline and the search.
- Below it, a street of shopfronts: one open as a wide shop window, the rest closed with the store's name running down the glass in its own typeface.
- The roll-up shutter is the one transition material: entrance, no-match and window switching.
- Each store's name always appears in that store's own typeface wherever the store is the subject.
- The cart is a row of bags, one per store, each with its own subtotal and checkout.
- Pill-shaped controls, Night Ink line buttons, one marigold action per region.
- Cool pavement ground (#eef0f5), Night Ink instead of black, no decorative shadows.
- Every product names its store; every pre-checkout price says "excl. tax".
- Arabic and English are equals: Arabic mirrors the street right-to-left and gets its own sign-painted display face.

## Colors

A saturated cobalt-and-marigold frame over cool pavement grey, with Night Ink for text and structure; all other color comes from the stores.

### Primary
- **Awning Cobalt** (#2234c9): the platform itself. The base stripe of the awning and its scallops, inline links on pavement ("See all stores", "See every match"), the focus ring on light grounds and the text caret. Never on a store surface.
- **Awning Cobalt Deep** (#1a2aa8): the pressed or hover shade of any cobalt control.
- **Awning Stripe** (#2b3fd8): the lighter alternate stripe and scallop of the awning. Never used on its own outside the awning and its rolled-up edge under the header.
- **Awning Mist** (#dfe3ff): the hero lede and the "Try" label on the awning.

### Secondary
- **Marigold** (#ffc531): market light. The one next action in a region ("Search all stores", "Open a store"), the header cart count, the focus ring on the awning and on Night Ink, the selected state in the studio, the badge of a status the reader has to act on (at 25%), text selection, and the short rules before studio facts. Text on marigold is always Night Ink.
- **Marigold Deep** (#f5b80f): hover state of marigold actions, and the outline of the badge on a status the reader has to act on.

### Neutral
- **Pavement** (#eef0f5): the page ground below the awning.
- **Pavement Deep** (#e1e4ee): the strip of road under the kerb, and the box-bag handle.
- **Canvas White** (#ffffff): the header bar, the footer's sign, the search shell, window price tags, text on cobalt and on Night Ink.
- **Kerb Line** (#d3d6e3): hairline row dividers in the store directory, tag borders, and the 2px dashed empty-state outline.
- **Night Ink** (#1b1a3a): all body text, line-button strokes, the kerb, the bag shelf, the directory's top rule, match pills, shutter labels, the toast, and the background of the studio band and footer. It replaces black everywhere.
- **Dusk Ink** (#5a5878): secondary text: ledes and descriptions on pavement, "excl. tax", compare-at prices, the street note, placeholder text and the search icon.
- **Ink Raised** (#2a2852): the studio's maker panel on Night Ink.
- **Ink Line** (#4a4878): borders of inputs and options on Night Ink.
- **Ink Mist** (#c9cbe0): body copy and field labels on Night Ink.
- **Ink Haze** (#a9abc6): footer text on Night Ink.
- **Ink Light** (#e4e5f2): the studio fact list and footer links on Night Ink.
- **Ink Rule** (#34325e): the 1px line above the footer, separating it from the studio band.
- **Error Brick** (#b42318): destructive actions and validation errors. Not used on the home page.

### Store colors (the store layer)

A store's colors are not platform tokens. Each store record carries four values, chosen by the vendor and checked by the platform:

| Key | Role | Constraint |
|---|---|---|
| `c` | The store's fill: fascia, window frame, shutter slats, product-tag fill, bag body, directory post, the 10px band on its product wells | Any hex the vendor picks |
| `on` | Text on `c` | White or Night Ink, whichever reaches 4.5:1 on `c` |
| `tx` | The store color as text and line art on light grounds: the vertical name, category icon, directory name | Must reach 4.5:1 on both `tint` and Pavement; darken `c` until it does |
| `tint` | The glass of its window and its product wells | `c` mixed about 18% into white (`color-mix(in oklab, c 18%, white)`) |

**Demo stores (reference values).** These synthetic stores populate the drafts and seed data; each one passes the Contrast Pair Rule.

| Store | `c` | `on` | `tx` | `tint` | Face | Bag |
|---|---|---|---|---|---|---|
| Northwind Knits | #0f766e | #ffffff | #0e6f67 | #d5ece8 | Zilla Slab | tote |
| Salt Lane Tea | #c9e4ca | #1c3b22 | #2f6b3a | #e8f3e8 | Young Serif | rope |
| Copper Kettle | #c8461e | #ffffff | #b23b0b | #fbe1d6 | Big Shoulders Display | twist |
| Paper & Pine | #2e3a59 | #ffffff | #2e3a59 | #e0e4ef | Courier Prime | twist |
| Byte Bazaar | #7c3aed | #ffffff | #6d28d9 | #ece3fd | Silkscreen | box |
| Moss & Mortar | #f4b6c2 | #4a1b28 | #a8324e | #fbe4e9 | Fredoka | rope |

The studio offers seven starting swatches: Paprika #c8461e, Teal #0f766e, Violet #7c3aed, Blush #f4b6c2, Sage #c9e4ca, Navy #2e3a59, Mustard #e0a526.

Shutter slats derive from `c`: `color-mix(in oklab, c 78%, Night Ink)` slats with `c 52%` grooves and a `c 40%` bottom bar, so every store's shutter is dark enough for its white-on-ink label.

### Named Rules

**The Two Layers Rule.** The platform layer (cobalt, marigold, Night Ink, pavement, Anybody, Familjen Grotesk) and the store layer (a store's `c`/`on`/`tx`/`tint` and its typeface) never trade places. A store's color and type appear only on things that store owns: its front, window, shutter, product wells and tags, bag, and directory row. Platform chrome is never painted in a store color, and a store surface is never cobalt or marigold.

**The Canopy Rule.** Cobalt belongs to the platform's frame: the logo, the awning and its edge under the header, links and focus. Nothing a store owns is cobalt.

**The Market Light Rule.** Marigold marks the one thing to do next in a region. One marigold action per region; everything else is a Night Ink line button, or a quiet one for the way out beside it. The one other use on a dashboard is the light marigold badge on a status that waits for the reader.

**The Contrast Pair Rule.** No store color ships without its `on` and `tx` partners passing WCAG AA 4.5:1. Pale store colors (sage, blush) keep their pale fill and get a dark `tx`; they are never used as text themselves.

## Typography

**Display Font:** Anybody (variable width and weight; with Familjen Grotesk, system-ui, sans-serif)
**Body Font:** Familjen Grotesk (with system-ui, sans-serif)
**Arabic Display Font:** Lalezar (with Readex Pro, system-ui, sans-serif)
**Arabic Body Font:** Readex Pro (variable weight 160–700; with system-ui, sans-serif)
**Store Faces:** a curated library vendors choose from (see below); never used for platform text.

**Character:** Anybody, pushed wide (118–130% width) and heavy (850–880), is the platform's painted sign-writing: it says "street" at a glance. Familjen Grotesk is the plain, friendly voice for everything a person reads or clicks. The store faces supply the variety, so the platform keeps to these two. In Arabic the same roles go to Lalezar, a heavy display face named after a Tehran street famous for its painted shop and cinema signs, and Readex Pro, a clear modern Arabic text face. Each font stack lists the Latin face first and the Arabic face second, so mixed text picks the right face per character.

### Hierarchy
- **Display** (Anybody 880, width 118%, clamp(2.4rem, 4.9vw, 4.4rem), line-height 0.9, −0.035em): the hero headline only, white on the awning, set as two deliberate lines ("Search the / whole street").
- **Headline** (Anybody 850, width 122%, clamp(2rem, 4vw, 3.3rem), 0.95, −0.03em): section headings, max 18ch. The studio band uses a larger step (870, width 128%, clamp(2.2rem, 4.4vw, 3.7rem), 0.93).
- **Tool title** (Anybody 850, width 118%, clamp(1.6rem, 2.4vw, 2.2rem), 1.05, −0.02em; utility `text-tool-title`): the page title on work screens (dashboards, account, orders, cart, checkout), and the one-line headline on the compact awning. These pages are for doing something, so the title names the page and leaves the room to the work.
- **Step numeral** (Anybody 850, width 130%, 1.3rem): the digit inside each 52px step circle.
- **Title** (Familjen Grotesk 600, 1.05rem, 1.3): product names. Step titles 1.2rem; empty-state titles 1.25rem; the window's store description 1.08rem.
- **Body** (Familjen Grotesk 400, 17px, 1.55; 16px below 560px): running copy at 40–54ch. The hero lede is 1.06rem at 46ch.
- **Label** (Familjen Grotesk 700, 0.98rem, 1): button text. Small buttons 0.86–0.9rem; header links 600 at 17px; footer links 400 at 0.95rem; cart count 700 at 0.8rem; match pills 700 at 0.82rem.
- **Small print** (Familjen Grotesk 400, 0.78–0.92rem): "excl. tax", product counts, the street note (0.95rem), field labels (0.85rem).

Prices: the amount at 1.12rem/700 (1rem on window tags), then the compare-at price struck through and "excl. tax" in Dusk Ink at about 0.85rem. Every price, count and subtotal uses tabular numerals.

### Store faces

Vendors choose one face from a curated library. Each face is registered with a weight, an optical base size (`fs`) and optional tracking (`ls`), so that names in very different faces look equally loud:

| Face | Weight | Base size `fs` | Tracking | Character |
|---|---|---|---|---|
| Zilla Slab | 700 | 1.6rem | 0 | Slab serif |
| Young Serif | 400 | 1.35rem | 0 | Soft serif |
| Big Shoulders Display (Google's `Big Shoulders` at `'opsz' 72`) | 800 | 1.9rem | 0.01em | Condensed |
| Courier Prime | 700 | 1.25rem | 0 | Typewriter |
| Silkscreen | 400 | 1.05rem | 0 | Pixel |
| Fredoka | 600 | 1.45rem | 0 | Rounded |

Each place a store name appears multiplies `fs` by a fixed factor:

| Where | Factor |
|---|---|
| Open fascia | 1.05 × fs |
| Vertical name on closed glass | 1.02 × fs (0.82 × fs on phone strips) |
| Product-well store tag | 0.55 × fs, at least 13px |
| Bag print | 0.9 × fs |
| Directory name | 1.6 × fs (1.15 × fs below 560px) |

### Named Rules

**The Own Type Rule.** Wherever a store is the subject (its fascia, window, product tag, bag, directory row), its name is set in its own face, weight, base size and color. Wherever a store is mentioned in a sentence or a control (the street note, toasts, "Visit Copper Kettle", aria labels), its name is plain Familjen Grotesk.

**The Sentence Case Rule.** No all-caps labels, no eyebrow text above headings, no "01 / 02" markers except on true sequences. A heading carries its own weight.

**The Self-Host Rule.** In the Next.js app, load Anybody (with its `wdth` axis), Familjen Grotesk, the Arabic faces Lalezar and Readex Pro (Arabic subset only) and the curated store faces through `next/font/google`, not a Google Fonts `<link>`. Load only the weights the table lists. In the app, the loaders live in `app/lib/global/fonts.ts` (store faces with `preload: false`), and the face registry with sizes and role factors is `app/lib/global/storeFaces.ts`. A storefront page loads only its own store's face; pages that show many stores (home, search, cart) load the faces of the stores on screen.

## Layout

Content sits in a centered 1240px column with 28px side gutters (18px below 560px). Sections stack with 64px between them (48px below 560px), and the studio band keeps the same gap from the last section. The gap is one token, `--section` in `app/globals.css`, used as `pt-section` and `pb-section`; never write the number on a page. White space separates sections, it never fills a page: an area with nothing to show shrinks to its content. Each section opens with a heading row: the heading and a one-line description (Dusk Ink, max 54ch) on the left, an optional cobalt text link on the right, 24px above the content (20px below 560px), wrapping on narrow screens.

**Home page order:** header → hero (awning, then street, then the category links) → featured / search results → "Your cart, packed by store" → the store walk → the studio band ("Letter your own front") → footer. Every section below the hero opens on the rail: a 2px Night Ink line 22px above its heading row, so the page reads as one street. Search results replace the featured grid in place; they never open a new page section.

**The awning** is a two-column grid (flexible headline column, 470px column for lede, search and chips; gap 28px 56px; bottom-aligned), padded 42px top and 38px bottom before the 30px scallops. It stacks to one column at 1080px. Inner pages use the compact awning instead (Components, The Awning).

**The street** sits 46px below the awning. From 820px up it is a 440px-tall flex row (460px on touch screens from 1080px up, where the buttons are taller) with 12px gaps: closed fronts take `flex-grow: 1`, the open front takes `flex-grow: 7.8` (about 88px closed fronts and a 680px window at full width). Below 1080px the gaps are 8px, closed fronts thin to a 4px frame and the open front takes `flex-grow: 11`, so the window stays about 500px wide at 820px. The open window's content keeps a minimum width (540px, 440px below 1080px) and is clipped while the front grows. A 12px Night Ink kerb and a 22px Pavement Deep road run under the whole street, overhanging it by 10px each side. The street note sits 12px below: the live message on the left, "Demo stores and stock." on the right.

**Grids:**
- Products: 4 columns (gaps 28px rows, 22px columns), 3 at 1080px, 2 at 820px (22px / 14px below 560px).
- "Your cart, packed by store": steps (0.9fr) beside bags (1.1fr), 64px gap, bottom-aligned; stacked at 1080px with a 44px gap.
- Bags: a grid that adds one column per store (min 184px, 156px below 560px), scrolling sideways when the cart holds more stores than fit.
- Directory (/stores): one row per store (10px post, store photo, name, description and count, "Visit" button), 26px gaps, 22px row padding.
- Store walk (home): one row of 320px fronts (288px below 1080px, min(76vw, 300px) below 820px) with 20px gaps (14px below 820px) on one kerb. From 820px wide and 800px tall it pins 86px below the top of the screen and the page scroll walks it sideways; elsewhere it swipes.
- Studio: copy beside a maker panel (1fr and 1.1fr, 56px gap), stacked at 820px; the maker's preview front sits above its controls below 1080px.

**Breakpoints** are 1080px, 820px and 560px, and the layout must hold at 360px.
- **Below 1080px:** header section links hide, the awning stacks, the window's three plinths keep a readable width (124–185px) and slide sideways when they don't all fit, and the product grids drop to three columns. The featured grid keeps four until 820px, because its eight products would leave a gap in three.
- **Below 820px:** the street stacks vertically. Closed fronts become 52px strips (a 14px fascia edge on the left, the name horizontal in the store's face, the match pill and a 40px photo of the first product on the right). The open front keeps a 54px fascia and its window flows to its content. Opening a front keeps it under the shopper's finger while the window above closes, then scrolls just far enough to show it.
- **Below 560px:** the sign-in link hides, the search stacks with a full-width button, product cards stack price above "Add", the drawn bags scale to 78% (their subtotals and buttons keep their size) on a shelf that runs to the screen's edges, and the studio band has 48px padding (64px from there to 820px).
- **On touch:** controls grow to 44px (Accessibility). Submitting the hero search puts the keyboard away, and a search or a chip brings the street into view.

## Elevation & Depth

The system is flat. Depth comes from the street itself: objects stand on a Night Ink kerb or shelf, windows have glass reflections, shutters have slats, and window tags tilt by a degree or two. There is exactly one shadow, on the one thing that floats: the search shell sitting on the awning.

### Shadow Vocabulary
- **Awning lift** (`box-shadow: 0 12px 28px rgb(10 14 70 / 0.32)`): the hero search shell on the awning. Nothing else.
- **Search focus** (`box-shadow: 0 0 0 4px #ffc531, 0 12px 28px rgb(10 14 70 / 0.32)`): the marigold ring added to the awning lift while the search has focus.

### Depth devices (not shadows)
- **Kerb** (12px Night Ink bar, 3px radius): under the street, under the bags ("shelf"), and under the studio preview front (10px, #0f0e26 on Ink Raised).
- **Glass reflection**: two diagonal white streaks at 115° (28% and 16% white) over every window's glass, above its contents and below the shutter.
- **Tilt**: window price tags rotate −2°, 1.5° and −1° in order.

### Named Rules

**The Kerb Rule.** Things that stand (shopfronts, bags, the preview front) stand on a Night Ink bar. Never ground an object with a drop shadow.

**The One Float Rule.** Only the search shell floats, so only the search shell casts a shadow. Cards, tags, bags, toasts and panels on pavement or ink stay flat.

## Shapes

Controls are pills; containers are gently rounded; nothing a store owns is a generic rounded card.

- **Full pill (999px):** every button, the search shell, quick chips, the cart count, match pills, status badges and the toast. Swatches in the studio are full circles, as are the 52px step circles (2px Night Ink ring).
- **Fascia (8px):** top corners of a store's fascia; 8px also rounds studio type options. On phone strips the fascia is the left edge (8px left corners) and the glass takes the right corners.
- **Well (14px):** product image wells and the empty-state outline.
- **Tag (6px):** window price tags, product-well store tags, shutter labels.
- **Plinth (4px):** the top corners of window plinths and the kerb ends (3px).
- **Panel (20px):** the studio's maker panel. Studio text fields use 10px.

**Signature silhouettes:**
- **The scalloped edge:** the awning ends in 30px half-circle scallops, two per 128px stripe pair, alternating cobalt and stripe blue.
- **The shopfront:** a fascia band in `c` above a glass panel in `tint`, framed left and right by `c` (8px closed, 12px open, 10px in the studio preview), no frame at the bottom: the kerb closes it.
- **The bag:** four handle types drawn in SVG over a tapered body: tote (a thick loop in `c` at 85% brightness), rope (a thin Night Ink cord with two knots), twist (a dashed kraft-paper handle, #c99b67) and box (a pill cut-out in Pavement). Each bag has a darker side gusset (13% black), a lighter fold at the top (14% white) and a 10% black base strip. The store picks the handle type.

Borders are 1px Kerb Line hairlines or 2px Night Ink lines (line buttons, the top rule of the directory and of dashboard lists, step circles); status badges use 1.5px. The only dashed line is the empty-state outline (2px Kerb Line).

## Components

Quiet pill controls under a loud street. The personality lives in the awning, the fronts, the shutters and the store faces, never in the controls.

### Buttons
- **Shape:** full pill, 2px border, 700-weight Familjen Grotesk, no icons that only decorate, never a trailing arrow.
- **Accent (marigold):** 46px tall, 22px side padding, Night Ink text. The one main action of its region: "Search all stores" on the awning, "Open a store" in the studio.
- **Line:** transparent with a 2px Night Ink border and Night Ink text, 38px tall (at least 44px on coarse pointers), 16px side padding, 0.9rem. Hover fills Night Ink with white text. Used for "Add", "Visit", "Clear search".
- **Line small:** 34px tall, 13px side padding, 0.86rem (44px tall on coarse pointers). Used inside windows and bags: "Add", "Visit Copper Kettle", "Check out".
- **Quiet:** no outline, 38px tall (at least 44px on coarse pointers), 12px side padding, Night Ink text, Pavement Deep on hover. Only for the way out beside an accent, such as Discard in the save bar.
- **States:** background and color change over 150ms; buttons sink 1px when pressed. Focus is a 3px outline at 3px offset: Awning Cobalt on pavement and white, marigold on the awning and Night Ink.

### Chips
- **Quick-search chips** sit under the search on the awning: full pills in white at 12% with a 30% white border, white 0.92rem text, 3px 12px padding, after a "Try" label in Awning Mist. Hover raises the fill to 22%. They fill the search and run it at once; they have no selected state.

### Status Badges
One style for every order, payment, delivery and store status: a 28px pill, 0.85rem at 600 weight, always an icon and text, so a status never rests on color alone. The tone says how much it matters now:
- **Current:** Canvas White with a 1.5px Night Ink outline.
- **Ended** (expired, cancelled, refunded, rejected): Pavement Deep without an outline, Dusk Ink text.
- **The reader has to act:** 25% marigold in white with a Marigold Deep outline. The page decides, because one person's task is another's news.
- **Failed or suspended:** Canvas White with an Error Brick outline and text. It stays red even when the reader has to act.

### Cards / Containers
- **Product card:** not a boxed card. A square well (14px radius) with a 10px strip of `c` across its top, then the product's photo filling the rest (`object-cover`). The store's `tint` shows while the photo loads. A product with no photo, or one that fails to load, shows its store's category icon in `tx` at 46% width. The store tag sits in the well's bottom-left corner: `c` fill, `on` text, the store's category icon (18px, stroke 8, no fill) before the name in the store's own face at 0.55 × fs (at least 13px), 6px radius, 4px 8px padding, and a 1px border of `on` at 35% so a pale tag holds its edge on a pale photo; it links to the store. The photo opens the product through the name's link, so it adds no tab stop. On a page that belongs to one store (its storefront, its products), the tag is left out (`showStoreTag={false}`), because the page already says whose products these are; the strip of `c` stays. Below the well: the product name (title), then a row with the price and a line "Add" button, stacked when the card is narrower than 240px. A product with several variants shows "Choose options", a link to its page, instead of "Add". Cards in a row share one height, so their buttons line up.
- **Empty state:** a 2px dashed Kerb Line outline, 14px radius, 28px padding (20px below 560px), holding a title that says what happened ("No store sells that yet"), a line saying what to try, and line buttons: words to search ("mug", "tea") and "Clear search". A search that fails uses the same box with "Try again".
- **Store photo:** every store row, card and tile starts with a picture of the store (`StorePhoto`), so shoppers see what it sells before they read. It shows the store's photo (`object-cover`); without one, its logo, whole, on Canvas White with a Kerb Line hairline; without either, its category's line icon in `tx` on `tint`, or a plain shop icon when the category has no drawing. A picture that fails to load gives way to the next. A stand-in photo (a real store's, while the API keeps no store photo) doesn't count as the store's photo: the store's logo goes before it, and the stand-in goes before the icon. Never initials. 96 by 72px in rows (64px square below 560px) with the well radius (14px). The alt text is empty, because the store's name always stands beside it.
- **Shadow strategy:** none (see the One Float Rule).

### Inputs / Fields
- **Hero search:** a white pill shell (5px padding, 18px left) holding a Dusk Ink search icon, a borderless 1.05rem input 44px tall, and the marigold submit button. It carries the Awning lift and, on focus, the marigold Search focus ring. Below 560px the shell becomes a 22px-radius block and the button goes full width under the input.
- **Studio fields (on Night Ink):** 42px tall, 10px radius, 1.5px Ink Line border, Night Ink fill, white text; focus turns the border marigold.
- **Swatches:** 32px circles; the selected one gets a marigold ring (3px gap, 5px ring).
- **Type options:** labels set in their own face, 8px radius, 1.5px Ink Line border; selected gets a marigold border and a Night Ink fill.
- **Error / disabled:** errors use Error Brick for the border and message. Disabled controls drop to 50% opacity and ignore the pointer.

### Navigation
- **Header:** one sticky white bar, 72px tall (64px below 560px), on every public, auth and shopper page, Create store and page not found. It holds the logo, then 600-weight section links (Featured, Stores, Sell on CommerceHub) that get a 3px cobalt line on hover and on the current page. At the other end: the language, "Sign in" (or "Account") as a 44px Night Ink line pill, and the cart link with a 24px marigold count. Section links hide below 1080px and move into the person menu, the word "Cart" hides below 820px, and the "Sign in" pill below 560px; the cart always stays.
- **Awning edge:** the awning rolled up under the header: a 4px stripe and 10px shallow scallops, with the awning's own 64px stripes. On a page that opens with an awning, full or compact, the two join into one piece; on every other page it is the only awning there is. It never animates.
- **Dashboards:** the seller and admin frames are tools with a side navigation, so they have their own 64px white bar with the same logo at every width, a Kerb Line hairline under it, and no awning edge or footer. A page never shows two bars. The side navigation stays in place while the page scrolls; below 1080px a menu button opens the same rows in a panel. Beside the logo, a 32px Pavement Deep tag says "Demo store" or "Demo admin" to a visitor who isn't signed in (a signed-in admin reads "Admin"). The "Demo store" tag hides below 384px, so the store's name fits. The account menu is the person icon alone, and "Sign in" is inside it.
- **Cart count:** bumps to 1.35× and back (400ms, spring) whenever an item is added.
- **Footer:** one Night Ink band on the same pages as the header. The logo hangs from its top edge as a shop sign: a white board (8px radius) on two 3px Ink Line hangers. Beside it are four lists of links (Shop, Stores on the street, Sell, Account), with 700-weight white titles and Ink Light links that underline on hover. Below an Ink Rule hairline: the demo disclosure ("CommerceHub is a portfolio demo. Payments run in Stripe test mode, and demo data resets every night.") and an underlined "Demo accounts" link. Store names are plain Familjen Grotesk here, because the footer is the platform's.

### Dashboard Pages
- **Page heading:** one row with the way back, the title in the tool title step with its line or date beside it, and the page's action at the end. Below 820px the way back takes its own row above the title, and a line that doesn't fit beside the title goes under it.
- **Lists:** straight on the pavement under a 2px Night Ink rule, with no card, header fill or radius. Filters and search sit in one wrapping row above the rule. A wide table scrolls inside the frame, never the page.
- **Save bar:** one white row at the bottom of the form at every width, 64px tall, with the status at the start, Discard as a quiet button and Save as the accent. On a phone, an error takes its own row above the buttons, so it can be read whole. It says "All changes saved" only after a save; before any change it says "No changes yet".

### Logo
- **Files:** `public/logo.png` (the mark, "Hub" and the tagline) and `public/small-logo.png` (the mark alone). `SiteLogo` draws both.
- **Ground:** the logo is cobalt, so it always stands on Canvas White. Never put it on cobalt or Night Ink, and never recolor it.
- **Top bars:** 52px tall from 560px up, without the tagline, which would be 4px tall there; the mark alone, 48px tall, below 560px.
- **Footer sign:** the whole logo with its tagline, 216px wide.
- **Arabic:** the logo never mirrors.

### The Awning (signature)
Vertical stripes alternating Awning Cobalt and Awning Stripe every 64px, ending in the scalloped edge, carrying the display headline (white), the lede (Awning Mist), the search and the quick chips. On load the scallops unroll once (scale from 0, 600ms spring, 100ms delay). The home page and search use this full awning.

**The compact awning** (`awning-compact`, used instead of `awning`) is for inner pages: cart, checkout, payment result, unsubscribe, account, orders and create store. It has the same 64px stripes and the same unrolling, with 20px scallops and its padding built in: 24px top and 18px bottom (20px and 14px below 560px). It carries one line in the tool title step, white, and nothing that needs a second row; the display and headline steps stay off it. Like the full awning, it takes marigold focus rings (`focus-on-dark`).

### The Street (signature, hero)
Six shopfronts in a fixed order, one open at a time. The order never changes; only widths and shutters do.
- **Closed front:** a 56px fascia in `c` (no text), then glass in `tint` showing the store's name running top to bottom (`writing-mode: vertical-rl`) in its own face and `tx`, and at the bottom a photo of the store's first product (52px, the plinths' 3px white frame) standing on the kerb. A store whose first product has no photo shows its category's line icon there (52px, `tx`). Line icons stand for a store's category (clothing, food and drink, home and kitchen, stationery, electronics, garden), never for a product. The whole front is one transparent button ("Look in the {store} window", `aria-expanded`, `aria-controls` the window) with an inset focus ring. Hover lightens the glass 20% toward white.
- **Open front (the shop window):** the fascia shows the store name in its face (1.05 × fs, `on`) with "{n} products" on the right. The glass (12px frame) holds lettering at the top (the store's one-line description, a meta line, and a "Visit {store}" line button on the right) and up to three plinths right under it. Each plinth is the product's photo (112px square, 66px below 1080px, a 3px white frame open at the bottom) standing on a translucent white block (55%) of stepped height, with a white price tag at the top of its face: name, price, "excl. tax", and "Add" across the tag's width. The blocks reach the floor and take up the spare height, so no band of empty glass stands between the lettering and the goods. While a plinth is cut off, the row fades into the tint at its end under a small chevron. The window is a labelled region; focus moves to the store name when it is opened by keyboard.
- **Match pill:** a 28px Night Ink pill hanging just below the fascia of a closed front, showing that store's number of matches.
- **Street note:** a live (polite) line under the kerb that always says what the street is showing: which window is open, how many stores sell the search term, or that none do and what to try. On the home page a row of category links (small line pills, after "Shop by category") follows it and leads to the store directory.

### The Shutter (signature material)
A roll-up shutter lives at the top of every window's glass as a 10px housing. Slats are 12px bands of `c` mixed 78% into Night Ink with 2px grooves (52%), and a 7px bottom bar (40%). It is the only material used for store state changes:
- **Entrance:** all shutters start down, then roll up front by front (800ms ease-out, 110ms apart, starting 450ms after load) after the scallops drop.
- **No match:** a closed front with nothing for the search rolls down fully and shows a Night Ink label, `No “mug” here` (vertical on wide screens, horizontal on strips).
- **Nothing anywhere:** if no store matches, every shutter comes down, including the open window's, labelled `No store on the street sells “kayak” yet`. Opening a shuttered front by hand lifts its shutter and shows what it does sell.
- **Switching windows:** the new window's shutter passes down and back up (800ms, closed from 42% to 58%) while its contents change.
- **Opening soon:** the studio preview shows its shutter 62% down with "Opening soon".

### Cart Bags (signature)
The cart is shown as bags, one per store, standing on a 12px Night Ink shelf. Each bag is drawn in the store's `c` with its own handle type, its name printed in its own face (0.9 × fs, `on`) with "{n} items", and up to two of its items' icons peeking out of the top. Under the shelf, centered under each bag: the bag's subtotal ("**$44.00** excl. tax") and a small line "Check out" button for that store alone. Adding a product makes its store's bag hop (14px, 500ms spring), or makes a new bag appear. An empty cart says "Your cart is empty. Add something and that store packs a bag for it here." The cart sheet and checkout reuse the same bag, subtotal and per-store button.

### Steps
A true sequence only: 52px circles with a 2px Night Ink ring and an Anybody numeral, then a 1.2rem title and a Dusk Ink line (max 42ch). Used for "Add from any store → Each store packs its own bag → Check out one bag at a time": under each other beside the bags, and in one row from 820px up while the cart is empty, with the empty-cart line under them.

### Store Directory (signature)
Rows, not a card grid: a photo shows what the store sells and its own lettering says who it is. A 2px Night Ink top rule, then one row per store: a 10px post in `c` the full height of the row, the store photo (Cards / Containers), the store name in its own face at 1.6 × fs in `tx` (underlines on hover), its description and product count in Dusk Ink, and a line "Visit" button. From 1080px up the description starts right after the longest name; below, it goes under the name. Rows divide with Kerb Line hairlines. The logo appears only in the photo's place, when the store has no photo, never beside it. When a category leaves two stores or fewer, "Other stores on the street" follows: up to five 96px-tall store photos, each a link with the name under it in its own face (0.82 × fs).

### Store Walk (signature, home)
The home page's "Every front on the street": up to eight stores as full shopfronts in a row, standing on one 12px Night Ink kerb. Each front is a fascia in `c` (76px or more, 8px top corners) with the name in its own face at 1.6 × fs in `on` (underlines on hover), then glass in `tint` behind a 10px frame in `c`. The glass holds the store photo at 16:10 in the plinths' 3px white frame under the glass reflection, the description (two lines at most, Night Ink), the category with its line icon in `tx` beside the exact product count in Dusk Ink, and a line "Visit" button. Each front has a shutter at the top of its glass. Where the walk pins (Layout), the section holds still under the header while the page scroll slides the street sideways by exactly what overflows the column (to the right in Arabic); a front reached by keyboard scrolls the page to the point of the walk that shows it. Elsewhere it is a rail that swipes with snap points. The /stores page keeps the Store Directory rows.

### Studio Band (signature, sellers)
A full-bleed Night Ink band ("Letter your own front"), about 430px tall at full width: the headline step, a lede in Ink Mist that opens with the plain promise ("Open your own store on CommerceHub"), a three-item fact list marked with 10×2px marigold dashes, and the marigold "Open a store". Beside it, the maker panel (Ink Raised, 20px radius, 24px padding) holds a live preview front (fascia, glass, shutter at "Opening soon", kerb) and the controls: store name (max 20 characters), color swatches and type options. The preview picks `on` automatically by contrast and derives `tint` as 18% of the color in white.

### Toast
A Night Ink pill fixed 24px above the bottom, centered, white 0.93rem text with one marigold link ("View cart"). It slides up (300ms spring), stays 3.4 seconds, and announces itself politely (`role="status"`). The words repeat the action: "Added Ramen bowl to your Copper Kettle bag"; "Checking out Salt Lane Tea only. Your other bags stay in your cart."

## Motion

One orchestrated entrance, then the walk down the page, then motion only in answer to what the person does.

- **Easing:** `--ease-out: cubic-bezier(.2, .8, .2, 1)` for shutters and the street; `--spring: cubic-bezier(.2, .9, .25, 1.15)` for small objects that land (pills, count, bags, toast, scallops).
- **Entrance (the only unprompted motion):** scallops unroll (600ms, 100ms delay), then shutters roll up front by front (800ms, 110ms stagger, from 450ms).
- **Opening a front:** widths change over 650ms ease-out while the new window's shutter passes (800ms). The closed front's name and product photo fade back in after 250ms.
- **Search:** shutters fall or rise (800ms); match pills drop in (350ms spring); a matching store's product photo grows to 1.12× while the rest fade to 25%. The page keeps the last settled search until the new one answers; after 250ms the grid dims to 60% and the lede says it is still looking. If the open window has no matches, the street walks to the store with the most matches after 320ms of no typing (immediately on submit or a chip).
- **Add to cart:** count bump (400ms), bag hop (500ms), toast (300ms).
- **Controls:** 150ms color changes, 1px press.
- **Walking the street (scroll, home page only, owner's request of 2026-12-21):** tied to scroll position, never to time, with CSS scroll-driven animations (`app/styles/scroll.css`). Each section's rail draws across from the start edge and its heading hangs down from it. Product cards, the cart steps and the studio's headline and facts rise 28px into place, a few percent of the scroll apart along a row. The store walk's shutters roll up front by front as it arrives, then the street slides sideways while it is pinned. Browsers without scroll-driven animations show the final state and the swiping rail.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, every animation and transition is off and every state change is instant; shutters start up, and the store walk is the swiping rail.

## Voice and Content

The street vocabulary is the interface vocabulary: street, front, window, shutter, bag. Use it consistently and plainly.

- **Actions say what happens:** "Search all stores", "Look in the {store} window", "Visit {store}", "Add", "Check out", "Open a store", "Clear search". The toast repeats the verb ("Added … to your … bag").
- **States give direction:** a no-match message names the missing term and suggests a broader one ("Try a broader word like “mug” or “tea”."). Errors never apologize.
- **Search terms** are quoted with curly quotes in English (“mug”) and guillemets in Arabic («كوب»). Possessives handle names ending in s in English ("Northwind Knits' window").
- **Counts are exact and pluralized** ("1 product", "3 products", "4 of 6 stores").
- **Honesty labels:** "Demo stores and stock." under the street, the demo and Stripe test-mode line in the footer, "excl. tax" on every pre-checkout price.

## Arabic and Right-to-Left

CommerceHub ships in Arabic and English. Every URL carries its locale (`/ar/…`, `/en/…`); Arabic pages set `lang="ar" dir="rtl"`. Arabic is not a translation layered on top: it gets its own type, line spacing and copy.

### Arabic type
- **Display and headlines:** Lalezar 400 (it is already heavy), at about 94% of the Latin size: display clamp(2.3rem, 4.6vw, 4.1rem) at line-height 1.2, headlines clamp(1.9rem, 3.7vw, 3rem) at 1.25, tool titles clamp(1.5rem, 2.25vw, 2.05rem) at 1.3. No width axis, so `font-stretch` does nothing; that is fine.
- **Text and controls:** Readex Pro, 17px body at line-height 1.75; labels and buttons at 600–700 like the Latin scale.
- **Never track Arabic.** Letter-spacing on Arabic breaks the joins between letters, so every Arabic run uses `letter-spacing: 0`, including display sizes where Latin uses −0.035em.
- **No italics, no all-caps equivalents.** Emphasis is weight only.
- **Store names stay in the store's face.** Store faces are Latin; if a vendor writes their store name in Arabic, the name falls back to Readex Pro at the face's weight (700 at most). Vendor content is shown as written, in its own direction (`dir="auto"` on store and product names).

### Mirroring
- **Mirrors:** page grids and heading rows, the awning's two columns, the search shell (icon at the inline start, button at the end), the street's order (the first store stands at the right), the window lettering and its "Visit" button, plinth order and the direction of tag tilts (−2°, 1.5°, −1° become 2°, −1.5°, 1°), the directory row (post on the right), the studio, toasts' link position, and any directional icon.
- **Does not mirror:** the awning stripes and scallops, shutters (they roll vertically), glass reflections, bag drawings, product line icons, the kerb, numerals and prices, logos and store names.
- **Closed fronts:** the vertical store name keeps `writing-mode: vertical-rl` in both directions, because store names are vendor text in their own script.
- **Build with logical properties only:** `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `text-align: start` (Tailwind `ms-*`, `pe-*`, `start-*`, `text-start`). Never `left`/`right`, `ml-*`/`mr-*` or `text-left` in components. Use the `rtl:` variant only for things logical properties can't express, such as flipping an icon or a tilt.

### Numbers, prices and mixed text
- **Digits:** Western digits (0–9) in both languages, so prices, counts and order numbers read the same everywhere. Format with `Intl.NumberFormat(locale, { numberingSystem: "latn" })`.
- **Prices:** USD in both languages, formatted per locale ("$26.00" in English, "26.00 US$" in Arabic). "excl. tax" is «غير شامل الضريبة».
- **Mixed direction:** wrap store names, product names, search terms and other user text in `<bdi>` (or `dir="auto"`) so Latin words inside Arabic sentences, and the reverse, never scramble punctuation.

### The street vocabulary in Arabic
Use the same words everywhere, as the English UI does:

| English | Arabic |
|---|---|
| street | الشارع |
| front (shopfront) | الواجهة |
| window | واجهة العرض |
| shutter | الباب الجرّار |
| bag | الكيس |
| Search all stores | ابحث في كل المتاجر |
| Visit {store} | زُر {store} |
| Add | أضِف |
| Check out | ادفع |
| Open a store | افتح متجرك |
| excl. tax | غير شامل الضريبة |

Arabic copy is written for Arabic readers, not translated word for word: short, plain Modern Standard Arabic, the same tone as the English. Brand and store names stay in their original script.

### Named Rules

**The Equal Languages Rule.** No screen ships in one language only. Every string exists in both translation files with the same key, and both directions are checked before a change lands.

**The No Tracking Rule.** Arabic text is never letter-spaced; tracking belongs to the Latin scale only.

## Accessibility

- Text contrast is WCAG AA 4.5:1 everywhere, including every store's `on` and `tx` pair (see the Contrast Pair Rule).
- Visible focus on every control: 3px outline, 3px offset, cobalt on light grounds and marigold on cobalt and ink; the front buttons use an inset ring (−4px offset).
- Each closed front is a real button with `aria-expanded` and `aria-controls`; each window is a region labelled by its store name. The street is a labelled list.
- The street note is `aria-live="polite"`; the toast is `role="status"`. Decorative art (vertical names, category icons, shutters, bags) is `aria-hidden`, and the store's name is given to assistive tech once, in text.
- Icon-only or repeated buttons carry the store in their accessible name ("Add Ramen bowl to your Copper Kettle bag", "Visit Copper Kettle").
- Touch targets are at least 44px on coarse pointers.
- `lang` and `dir` are set on `<html>` for the page's locale; text in the other script is wrapped in `<bdi>` or carries `dir="auto"`, and gets its own `lang` when it is a whole phrase.
- Light theme only; no dark theme until one is designed.

## Extending the System

Future surfaces keep both layers and the same vocabulary:

- **Storefront pages:** the store's open front (fascia plus window, with framed photos of its goods standing on the kerb) is the page header, under the platform header. The fascia shows the store's logo, whole on a white tile, before its name when it has one. Products come early: the sample pages show the categories or featured goods, then the whole shelf, then the story. The store's face and colors lead; platform chrome stays cobalt and marigold.
- **Search results page:** one row of 64px store fronts on a kerb above the results grid. Each front carries the store's name and its match count and filters the grid; a store with nothing is shuttered. The tall street stays on the home page, so results start on the first screen.
- **Cart sheet and checkout:** bags, one per store, each with its own subtotal ("excl. tax and shipping") and its own checkout. Checkout handles one bag.
- **Vendor dashboard and admin (Operate mode):** platform layer only, on pavement, with pill controls and line buttons. A store's own color and face appear only in previews of what customers will see.

## Do's and Don'ts

### Do:
- **Do** keep the two layers apart: platform cobalt, marigold, Night Ink, pavement, Anybody and Familjen Grotesk; store color and face only on things the store owns.
- **Do** set a store's name in its own face wherever the store is the subject, using its base size times the role factor.
- **Do** give every store color an `on` and a `tx` that reach 4.5:1, and a `tint` of about 18% in white.
- **Do** use the shutter for every store state change: entrance, the store walk's arrival, no match, switching windows, opening soon.
- **Do** stand objects on a 12px Night Ink kerb or shelf instead of giving them shadows.
- **Do** keep one marigold action per region and make every other action a Night Ink line pill, or a quiet pill for the way out beside it.
- **Do** show the store on every product, except on that store's own pages, and "excl. tax" on every pre-checkout price.
- **Do** start every store row, card and tile with the store's photo, and never stand in initials for it.
- **Do** show the cart as one bag per store, each with its own subtotal and checkout.
- **Do** keep the street's order fixed; shutter stores that don't match instead of removing them.
- **Do** number only true sequences, such as the three checkout steps.
- **Do** build every layout with logical properties so Arabic mirrors without extra code, and check every screen in both `/en` and `/ar`.
- **Do** set Arabic in Lalezar (display) and Readex Pro (text) with zero letter-spacing and the taller Arabic line-heights.

### Don't:
- **Don't** paint store surfaces cobalt or marigold, or platform chrome in a store's color.
- **Don't** set platform text (headings, buttons, notes, toasts) in a store face, or store names on store-owned surfaces in Familjen Grotesk.
- **Don't** add shadows to anything except the hero search shell.
- **Don't** invent new transitions for store states (fades, slides, wipes); use the shutter.
- **Don't** chop content into identical bordered cards with one radius and a soft grey shadow.
- **Don't** use all-caps labels, eyebrow text, middle-dot meta strings or trailing arrows on buttons; only a way back carries an arrow, at its start.
- **Don't** use pure black or a warm cream ground; text is Night Ink (#1b1a3a) and the ground is Pavement (#eef0f5).
- **Don't** add motion that nobody asked for beyond the one entrance and the home page's scroll walk.
- **Don't** use `left`/`right`, `ml-*`/`mr-*` or `text-left`/`text-right` in components, or letter-space Arabic text.
- **Don't** hard-code interface text; every string comes from the translation files in both languages.
- **Don't** add a dark theme until one is designed; the app is light only.
