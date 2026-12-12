// WCAG relative luminance of a #rrggbb color.
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * The `on` color for a store fill (DESIGN.md, The Contrast Pair Rule):
 * white when it reaches 4.5:1 on the fill, Night Ink otherwise.
 */
export function textOnColor(hex: string): "var(--canvas-white)" | "var(--night-ink)" {
  return 1.05 / (luminance(hex) + 0.05) >= 4.5 ? "var(--canvas-white)" : "var(--night-ink)";
}
