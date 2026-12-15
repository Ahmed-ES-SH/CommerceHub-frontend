/*
  Line icons (DESIGN.md, Product card and The Street): drawn on a 100×100
  grid, stroked in the store's `tx` with a white fill. The first eighteen come from
  design-drafts/home-draft-6-high-street.html; the rest extend the set in the
  same stroke and proportions. Each icon is a list of SVG path data.
*/

function rect(x: number, y: number, w: number, h: number, r = 0): string {
  if (!r) return `M${x} ${y}h${w}v${h}H${x}z`;
  const arc = (dx: number, dy: number) => `a${r} ${r} 0 0 1 ${dx} ${dy}`;
  return `M${x + r} ${y}h${w - 2 * r}${arc(r, r)}v${h - 2 * r}${arc(-r, r)}H${x + r}${arc(-r, -r)}V${y + r}${arc(r, -r)}z`;
}

function ellipse(cx: number, cy: number, rx: number, ry = rx): string {
  return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0z`;
}

export const productIcons = {
  // ---- from the approved draft ----
  hoodie: [
    "M38 12c3 6 7 9 12 9s9-3 12-9l18 9 8 22-12 5v32H24V48l-12-5 8-22z",
    "M40 52h20v14H40z",
  ],
  beanie: ["M20 66c0-22 14-36 30-36s30 14 30 36", "M16 66h68v12H16z", ellipse(50, 22, 8)],
  scarf: ["M34 14h32v26c0 8-6 12-16 12s-16-4-16-12z", "M40 50v34l8-4 8 4V50", "M40 70h16"],
  tin: [rect(28, 26, 44, 60, 5), "M28 38h44M34 18h32v8H34z"],
  pouch: ["M30 24h40l4 60H26z", "M30 24l6-8h28l6 8", "M40 46h20M40 56h14"],
  cup: [
    "M26 34h48l-6 44a8 8 0 0 1-8 7H40a8 8 0 0 1-8-7z",
    "M30 48h40",
    "M44 14c-2 5 2 8 0 13M56 14c-2 5 2 8 0 13",
  ],
  mug: [
    "M22 28h44v40a12 12 0 0 1-12 12H34a12 12 0 0 1-12-12z",
    "M66 38h6a10 10 0 0 1 0 20h-6",
    "M30 40h4M42 52h4M34 62h4",
  ],
  bowl: ["M14 44h72c0 20-16 34-36 34S14 64 14 44z", "M38 86h24", "M60 16 42 44M72 20 54 44"],
  plate: [ellipse(50, 56, 38, 16), ellipse(50, 54, 22, 8)],
  notebook: [rect(24, 12, 52, 76, 4), "M34 12v76M44 32h22M44 44h22"],
  pen: ["M24 76 70 30l8 8-46 46-12 4z", "M64 36l8 8M70 30l6-6 8 8-6 6"],
  pencilmug: [
    "M30 44h40v34a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8z",
    "M38 44 34 14l6 4 4 26M52 44V12l5 6v26M62 44l6-28 4 6-4 22",
  ],
  cable: [
    rect(18, 20, 14, 22, 3),
    rect(68, 58, 14, 22, 3),
    "M25 42v12c0 14 10 18 25 18s25-4 25-18V58",
    "M22 20v-8M28 20v-8",
  ],
  charger: [rect(28, 30, 44, 50, 8), "M40 30V16M60 30V16", "M52 44l-8 12h12l-8 12"],
  warmer: [
    "M30 26h34v34a10 10 0 0 1-10 10H40a10 10 0 0 1-10-10z",
    "M64 34h5a8 8 0 0 1 0 16h-5",
    rect(18, 74, 64, 10, 4),
  ],
  plant: [
    "M30 56h40l-5 30H35z",
    "M50 56V40m0 0c0-12-9-18-20-18 0 12 9 18 20 18zm0 0c0-12 9-18 20-18 0 12-9 18-20 18z",
  ],
  snake: [
    "M32 62h36l-4 26H36z",
    "M42 62c-4-14-2-30 4-44 4 14 4 30 0 44M54 62c2-12 6-22 14-30 0 12-4 22-10 30",
  ],
  can: [
    "M28 40h40v38H28z",
    "M68 50l22-18",
    "M86 28l8 8",
    "M36 40c0-8 6-12 12-12s12 4 12 12",
  ],
  // ---- extended set ----
  socks: ["M36 14h24v42l16 14a9 9 0 0 1-12 13L40 66a8 8 0 0 1-4-7z", "M36 26h24"],
  mittens: [
    "M34 84V46c0-14 6-26 18-26s18 10 18 22v42z",
    "M34 54c-8-2-12-8-10-14s10-6 12 0",
    "M34 74h36",
  ],
  blanket: ["M18 26h64v44H18z", "M18 38h64M18 58h64", "M28 70v10M40 70v10M52 70v10M64 70v10"],
  teapot: [
    "M24 52c0-14 12-22 26-22s26 8 26 22-10 28-26 28-26-14-26-28z",
    "M76 50l12-12M24 52c-8 0-12-6-10-14",
    "M42 30c0-8 16-8 16 0",
  ],
  jar: [rect(30, 32, 40, 54, 8), rect(34, 18, 32, 14, 3), "M30 52h40"],
  vase: [
    "M40 14h20v10c0 6 12 12 12 30s-10 32-22 32-22-14-22-32 12-24 12-30z",
    "M40 24h20",
  ],
  envelope: [rect(16, 26, 68, 48, 4), "M16 30l34 24 34-24"],
  pencil: ["M22 78 66 34l10 10-44 44H22z", "M60 40l10 10"],
  ruler: [rect(14, 36, 72, 28, 3), "M26 36v10M38 36v14M50 36v10M62 36v14M74 36v10"],
  mouse: [rect(30, 16, 40, 68, 20), "M50 16v22"],
  keyboard: [rect(12, 30, 76, 40, 5), "M22 42h4M34 42h4M46 42h4M58 42h4M70 42h4M22 52h4M70 52h4M34 60h32"],
  headphones: [
    "M20 62V52a30 30 0 0 1 60 0v10",
    rect(16, 58, 16, 26, 5),
    rect(68, 58, 16, 26, 5),
  ],
  lamp: ["M34 16h32l10 30H24z", "M50 46v30M34 84h32"],
  cactus: [
    "M34 62h32l-4 24H38z",
    "M44 62V24a6 6 0 0 1 12 0v38M44 44h-8a6 6 0 0 1-6-6v-8M56 50h8a6 6 0 0 0 6-6v-6",
  ],
  trowel: ["M50 12c14 10 18 26 10 40l-10 6-10-6c-8-14-4-30 10-40z", rect(44, 62, 12, 24, 4)],
  seeds: [rect(28, 14, 44, 72, 2), "M28 26h44", ellipse(50, 56, 10)],
} satisfies Record<string, string[]>;

export type ProductIconName = keyof typeof productIcons;
