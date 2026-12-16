import { productPhotos } from "@/app/lib/global/mockData/productPhotos";
import type { ImageResource } from "@/app/lib/global/catalogTypes";

/*
  Free Unsplash photos (https://unsplash.com/license). Product galleries use
  each product's own photo from productPhotos.ts, followed by close-up crops
  of that same photo. Storefront heroes use one checked photo per subject.
*/
const heroPhotos = {
  knit: "1517841905240-472988babdf9",
  tea: "1544787219-7f47ccb76574",
  ceramic: "1525974160448-038dacadcc71",
  paper: "1585336261022-680e295ce3fe",
  tech: "1558618666-fcd25c85cd64",
  plant: "1525498128493-380d1990a112",
} as const;

const SIZE = { width: 1200, height: 1200 };
const DEFAULT_FOCUS = { x: 0.5, y: 0.5, zoom: 1 };
const CLOSE_UP_FRAMES = [
  { dx: 0, dy: 0, zoom: 1.7 },
  { dx: -0.15, dy: -0.15, zoom: 2.2 },
  { dx: 0.15, dy: 0.15, zoom: 2.2 },
];

function photoUrl(id: string, width: number, height: number): string {
  return `https://images.unsplash.com/photo-${id}?w=${width}&h=${height}&q=80&auto=format&fit=crop`;
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function focusQuery(x: number, y: number, zoom: number): string {
  return `&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${zoom}`;
}

/** A product's own photo and close-up crops of it; empty when it has no photo. */
export function productGallery(
  productSlug: string,
  name: string,
  idPrefix: string,
  count: number,
): ImageResource[] {
  const photo = productPhotos[productSlug];
  if (!photo) return [];
  const focus = photo.focus ?? DEFAULT_FOCUS;
  const leadUrl = `${photoUrl(photo.id, SIZE.width, SIZE.height)}${
    photo.focus ? focusQuery(focus.x, focus.y, focus.zoom) : ""
  }`;
  const lead: ImageResource = {
    id: `${idPrefix}-img-lead`,
    url: leadUrl,
    alt_text: name,
    ...SIZE,
    sort_order: 0,
  };
  const closeUps = Array.from({ length: Math.max(0, count - 1) }, (_, index) => {
    const frame = CLOSE_UP_FRAMES[index % CLOSE_UP_FRAMES.length];
    const x = round(clamp(focus.x + frame.dx));
    const y = round(clamp(focus.y + frame.dy));
    const zoom = round(focus.zoom * frame.zoom);
    return {
      id: `${idPrefix}-img-${index + 1}`,
      url: `${photoUrl(photo.id, SIZE.width, SIZE.height)}${focusQuery(x, y, zoom)}`,
      alt_text: `${name}, close-up`,
      ...SIZE,
      sort_order: index + 1,
    };
  });
  return [lead, ...closeUps];
}

/** A wide storefront hero photo: one photo for each store subject. */
export function heroPhoto(
  subject: keyof typeof heroPhotos,
  alt: string,
  idPrefix: string,
): ImageResource {
  return {
    id: `${idPrefix}-hero`,
    url: photoUrl(heroPhotos[subject], 2400, 1000),
    alt_text: alt,
    width: 2400,
    height: 1000,
    sort_order: 0,
  };
}
