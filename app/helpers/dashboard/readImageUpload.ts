import "server-only";
import { STORE_LOGO_MAX_BYTES } from "@/app/lib/dashboard/storeLogo";
import { storeIdSchema } from "@/app/lib/dashboard/vendorStoreSchemas";

/*
  The logo a browser uploads, with the id of the store it is for.
  Content-Length can be missing or wrong, so the bytes are counted as they
  arrive and nothing past the limit is read.
*/

/** What the form may add around the file: boundaries, headers, the file's name, the store's id. */
const FORM_ALLOWANCE_BYTES = 16 * 1024;

type LogoForm = { logo: File; storeId: number };

type LogoUpload =
  | ({ kind: "ok" } & LogoForm)
  | { kind: "tooLarge" }
  /** Not a form that holds one logo, the store's id and nothing else. */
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
function readLogoForm(form: FormData): LogoForm | null {
  if ([...form.keys()].length !== 2) return null;
  const logo = form.get("logo");
  const storeId = storeIdOf(form.get("store_id"));
  return logo instanceof File && storeId !== null ? { logo, storeId } : null;
}

export async function readLogoUpload(request: Request): Promise<LogoUpload> {
  if (!request.body) return { kind: "unreadable" };
  try {
    const body = await readAtMost(request.body, STORE_LOGO_MAX_BYTES + FORM_ALLOWANCE_BYTES);
    if (!body) return { kind: "tooLarge" };
    const contentType = request.headers.get("content-type") ?? "";
    const form = await new Response(body, { headers: { "Content-Type": contentType } }).formData();
    const upload = readLogoForm(form);
    if (!upload) return { kind: "unreadable" };
    return upload.logo.size > STORE_LOGO_MAX_BYTES ? { kind: "tooLarge" } : { kind: "ok", ...upload };
  } catch {
    // Not a form at all, or the upload broke off.
    return { kind: "unreadable" };
  }
}
