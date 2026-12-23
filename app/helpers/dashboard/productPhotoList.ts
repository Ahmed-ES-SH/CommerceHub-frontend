import {
  PRODUCT_PHOTO_TYPES,
  PRODUCT_PHOTOS_MAX,
  type ProductFormPhoto,
} from "@/app/lib/dashboard/productFormSchema";
import { PRODUCT_PHOTO_MAX_BYTES } from "@/app/lib/dashboard/productPhoto";

/*
  The rules of the product's photos (build notes 6, Photos): which files can
  be added, and the changes to the list. Nothing here changes what it is given.
*/

export type PhotoRefusalReason = "tooLarge" | "notImage" | "otherImage";
export type PhotoRefusal = { fileName: string; reason: PhotoRefusalReason };
export type PhotoPick<PickedFile> = {
  accepted: PickedFile[];
  refused: PhotoRefusal[];
  /** Good photos that found no place. */
  overLimit: number;
};

type FileFacts = Pick<File, "name" | "type" | "size">;

/** An iPhone photo, which many browsers hand over without a type. */
const UNTYPED_IMAGE = /\.(heic|heif)$/i;

/** Why a file can't be used, or null. The type comes first: a smaller PDF is still no photo. */
export function photoRefusal({ name, type, size }: FileFacts): PhotoRefusalReason | null {
  if (!PRODUCT_PHOTO_TYPES.some((allowed) => allowed === type)) {
    return type.startsWith("image/") || UNTYPED_IMAGE.test(name) ? "otherImage" : "notImage";
  }
  return size > PRODUCT_PHOTO_MAX_BYTES ? "tooLarge" : null;
}

/** Sorts a pick: a refused file takes no place, so the first good ones that fit are added. */
export function sortPickedFiles<PickedFile extends FileFacts>(
  files: PickedFile[],
  photoCount: number,
): PhotoPick<PickedFile> {
  const refused: PhotoRefusal[] = [];
  const good = files.filter((file) => {
    const reason = photoRefusal(file);
    if (reason) refused.push({ fileName: file.name, reason });
    return reason === null;
  });
  const accepted = good.slice(0, Math.max(0, PRODUCT_PHOTOS_MAX - photoCount));
  return { accepted, refused, overLimit: good.length - accepted.length };
}

/** The photo at its new place, counted from 0. A place outside the list changes nothing. */
export function movePhoto(
  photos: ProductFormPhoto[],
  key: string,
  place: number,
): ProductFormPhoto[] {
  const from = photos.findIndex((photo) => photo.key === key);
  if (from === -1 || from === place || place < 0 || place >= photos.length) return photos;
  const others = photos.filter((photo) => photo.key !== key);
  return [...others.slice(0, place), photos[from], ...others.slice(place)];
}

/** The list without the photo, and the key of the one that took its place, if any. */
export function removePhoto(
  photos: ProductFormPhoto[],
  key: string,
): { photos: ProductFormPhoto[]; nextKey: string | null } {
  const index = photos.findIndex((photo) => photo.key === key);
  return {
    photos: photos.filter((photo) => photo.key !== key),
    nextKey: index === -1 ? null : (photos[index + 1]?.key ?? null),
  };
}

/** The upload is done: the photo has its id, wherever it stands by now. */
export function withPhotoId(
  photos: ProductFormPhoto[],
  key: string,
  id: string,
): ProductFormPhoto[] {
  return photos.map((photo) => (photo.key === key ? { ...photo, id } : photo));
}
