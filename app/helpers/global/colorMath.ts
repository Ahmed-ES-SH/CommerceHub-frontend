type Rgb = [number, number, number];
type Oklab = [number, number, number];

const NIGHT_INK = "#1b1a3a";
const HEX_COLOR = /^#[\da-f]{6}$/i;

/** #RRGGBB, the only way a store color is written. */
export function isHexColor(value: string): boolean {
  return HEX_COLOR.test(value);
}

export function parseHexColor(hex: string): Rgb {
  const normalizedHex = (isHexColor(hex) ? hex : NIGHT_INK).slice(1);
  return [0, 2, 4].map((offset) => Number.parseInt(normalizedHex.slice(offset, offset + 2), 16)) as Rgb;
}

function linearChannel(channel: number): number {
  const normalized = channel / 255;
  return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
}

export function luminance(color: Rgb): number {
  const [red, green, blue] = color.map(linearChannel);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function contrastRatio(first: Rgb, second: Rgb): number {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

function toOklab(color: Rgb): Oklab {
  const [red, green, blue] = color.map(linearChannel);
  const l = Math.cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue);
  const m = Math.cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue);
  const s = Math.cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function linearRgbFromOklab([lightness, a, b]: Oklab): Rgb {
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

function inSrgbGamut(color: Rgb): boolean {
  return color.every((channel) => channel >= -0.0000001 && channel <= 1.0000001);
}

function gamutMappedOklab(lightness: number, a: number, b: number): Rgb {
  let chromaScale = 1;
  let linear = linearRgbFromOklab([lightness, a, b]);
  if (!inSrgbGamut(linear)) {
    let inGamutScale = 0;
    let outOfGamutScale = 1;
    for (let attempt = 0; attempt < 20; attempt += 1) {
      const midpoint = (inGamutScale + outOfGamutScale) / 2;
      const candidate = linearRgbFromOklab([lightness, a * midpoint, b * midpoint]);
      if (inSrgbGamut(candidate)) inGamutScale = midpoint;
      else outOfGamutScale = midpoint;
    }
    chromaScale = inGamutScale;
    linear = linearRgbFromOklab([lightness, a * chromaScale, b * chromaScale]);
  }
  return linear.map((channel) => {
    const bounded = Math.min(1, Math.max(0, channel));
    return 255 * (bounded <= 0.0031308 ? 12.92 * bounded : 1.055 * bounded ** (1 / 2.4) - 0.055);
  }) as Rgb;
}

export function mixInOklab(first: Rgb, second: Rgb, firstWeight: number): Rgb {
  const firstLab = toOklab(first);
  const secondLab = toOklab(second);
  const mixed = firstLab.map((channel, index) => channel * firstWeight + secondLab[index] * (1 - firstWeight)) as Oklab;
  return gamutMappedOklab(mixed[0], mixed[1], mixed[2]);
}

export function toHex(color: Rgb): string {
  return `#${color.map((channel) => Math.round(Math.min(255, Math.max(0, channel)))
    .toString(16).padStart(2, "0")).join("")}`;
}

/** Darkens without rotating hue, reducing chroma only as needed to stay in sRGB. */
export function darkenOklabUntilReadable(color: Rgb, isReadable: (candidate: Rgb) => boolean): Rgb {
  const [lightness, a, b] = toOklab(color);
  const original = gamutMappedOklab(lightness, a, b);
  if (isReadable(original)) return original;

  let readableLightness = 0;
  let unreadableLightness = lightness;
  for (let attempt = 0; attempt < 28; attempt += 1) {
    const midpoint = (readableLightness + unreadableLightness) / 2;
    const candidate = gamutMappedOklab(midpoint, a, b);
    if (isReadable(candidate)) readableLightness = midpoint;
    else unreadableLightness = midpoint;
  }
  return gamutMappedOklab(readableLightness, a, b);
}
