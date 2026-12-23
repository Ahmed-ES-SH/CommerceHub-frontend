import "server-only";
import { storeIdSchema } from "@/app/lib/dashboard/vendorStoreSchemas";

/*
  A picture a browser uploads (a store's logo, a product's photo), with the id
  of the store it is for. Content-Length can be missing or wrong, so the bytes
  are counted as they arrive and nothing past the limit is read.
*/

/** What the form may add around the file: boundaries, headers, the file's name, the store's id. */
const FORM_ALLOWANCE_BYTES = 16 * 1024;

type ImageForm = { file: File; storeId: number };

type ImageUpload =
  | ({ kind: "ok" } & ImageForm)
  | { kind: "tooLarge" }
  /** Not a form that holds one picture, the store's id and nothing else. */
  | { kind: "unreadable" };

/** The whole body, or null as soon as it is longer than `maxBytes`. */
async function readAtMost(body: NonNullable<Request["body"]>, maxBytes: number): Promise<Blob | null> {
  const reader = body.getReader();
  const chunks: BlobPart[] = [];
  let size = 0;
  for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
    size += chunk.value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(chunk.value);
  }
  return new Blob(chunks);
}

function storeIdOf(value: FormDataEntryValue | null): number | null {
  // Digits only: Number() alone would also take " 7 ", "1e3" and "0x10".
  if (typeof value !== "string" || !/^\d+$/.test(value)) return null;
  const id = storeIdSchema.safeParse(Number(value));
  return id.success ? id.data : null;
}

/* Two fields, and with both names found that is one of each. */
function readImageForm(form: FormData, field: string): ImageForm | null {
  if ([...form.keys()].length !== 2) return null;
  const file = form.get(field);
  const storeId = storeIdOf(form.get("store_id"));
  return file instanceof File && storeId !== null ? { file, storeId } : null;
}

/** The picture in `field`, at most `maxBytes` of it, and `store_id`. */
export async function readImageUpload(
  request: Request,
  field: string,
  maxBytes: number,
): Promise<ImageUpload> {
  if (!request.body) return { kind: "unreadable" };
  try {
    const body = await readAtMost(request.body, maxBytes + FORM_ALLOWANCE_BYTES);
    if (!body) return { kind: "tooLarge" };
    const contentType = request.headers.get("content-type") ?? "";
    const form = await new Response(body, { headers: { "Content-Type": contentType } }).formData();
    const upload = readImageForm(form, field);
    if (!upload) return { kind: "unreadable" };
    return upload.file.size > maxBytes ? { kind: "tooLarge" } : { kind: "ok", ...upload };
  } catch {
    // Not a form at all, or the upload broke off.
    return { kind: "unreadable" };
  }
}
