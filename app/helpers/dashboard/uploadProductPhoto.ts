import { productAnswer, type SaveProblem } from "@/app/helpers/dashboard/productRequests";
import type { VendorProductTarget } from "@/app/helpers/dashboard/vendorWriteProblem";
import { bffAnswerOf, type BffAnswer } from "@/app/helpers/global/sendToBff";
import { apiVendorImageAnswerSchema } from "@/app/lib/dashboard/vendorProductSchemas";

/*
  Sends one photo of a product to /bff. fetch() doesn't say how much was sent,
  so the progress needs XMLHttpRequest.
*/

/** Longer than the route may run (its maxDuration is 30 seconds). */
const UPLOAD_TIMEOUT_MS = 35_000;

export type UploadedPhoto = { id: string; sortOrder: number };

type PhotoUploadResult =
  | { ok: true; photo: UploadedPhoto }
  | { ok: false; problem: SaveProblem };

type PhotoToUpload = VendorProductTarget & {
  file: File;
  /** From 0 to 100. */
  onProgress: (percent: number) => void;
};

const NO_ANSWER: BffAnswer = { kind: "failed", failure: { kind: "offline" } };

function postPhoto({ productId, storeId, locale, file, onProgress }: PhotoToUpload): Promise<BffAnswer> {
  const form = new FormData();
  form.set("image", file);
  form.set("store_id", String(storeId));

  return new Promise((resolve) => {
    const request = new XMLHttpRequest();
    request.open("POST", `/bff/vendor/products/${productId}/images`);
    request.setRequestHeader("Accept-Language", locale);
    request.timeout = UPLOAD_TIMEOUT_MS;
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    request.onload = () => {
      const retryAfter = request.getResponseHeader("retry-after");
      resolve(bffAnswerOf(request.status, retryAfter, request.responseText));
    };
    request.onerror = () => resolve(NO_ANSWER);
    request.ontimeout = () => resolve(NO_ANSWER);
    request.onabort = () => resolve(NO_ANSWER);
    request.send(form);
  });
}

export async function uploadProductPhoto(photo: PhotoToUpload): Promise<PhotoUploadResult> {
  const answer = productAnswer(await postPhoto(photo));
  if (!answer.ok) return answer;
  const saved = apiVendorImageAnswerSchema.safeParse(answer.body);
  // The API said yes, but which photo it made can't be read here.
  if (!saved.success) return { ok: false, problem: { kind: "lost" } };
  const { id, sort_order: sortOrder } = saved.data.data;
  return { ok: true, photo: { id: String(id), sortOrder } };
}
