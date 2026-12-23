import type { SaveProblem } from "@/app/helpers/dashboard/productRequests";
import type { UploadedPhoto } from "@/app/helpers/dashboard/uploadProductPhoto";
import type { ProductFormValues } from "@/app/lib/dashboard/productFormSchema";
import type { Locale } from "@/app/lib/global/locales";

/* What the steps of one save share, and what a step says when it fails. */

/** The form's side of the photo uploads: the files are its own. */
export type PhotoUploadHost = {
  fileOf: (key: string) => File | undefined;
  uploading: (key: string, percent: number) => void;
  /** `answered` is false when the photo may have arrived anyway. */
  failed: (key: string, answered: boolean) => void;
  uploaded: (key: string, photo: UploadedPhoto) => void;
};

export type SaveRun = {
  /** The form as it was sent: checked and trimmed. */
  values: ProductFormValues;
  /** The store the page shows. */
  storeId: number;
  locale: Locale;
  /** The photos this form has held. Another one on the server is left alone. */
  knownPhotos: ReadonlySet<string>;
  photos: PhotoUploadHost;
};

/** A part of the form that the API couldn't take. */
export type RefusedField = {
  /** The API's name of it, such as "slug" or "sku". */
  field: string;
  /** The row of the option it belongs to. */
  rowKey?: string;
  /** The kind of option whose rename it is. */
  kindKey?: string;
};

export type SaveFailure = {
  problem: SaveProblem;
  refused?: RefusedField[];
  /** The file names of the photos that didn't upload. */
  photos?: string[];
};

/** The API's "variants.1.sku" of a new product, as the field and the row it was sent from. */
export function failureOf(
  problem: SaveProblem,
  rowKey?: string,
  newRowKeys: string[] = [],
): SaveFailure {
  if (problem.kind !== "invalid") return { problem };
  const refused = problem.fields.map((name) => {
    const nested = /^variants\.(\d+)\.(\w+)/.exec(name);
    return nested
      ? { field: nested[2], rowKey: newRowKeys[Number(nested[1])] }
      : { field: name, rowKey };
  });
  return { problem, refused };
}
