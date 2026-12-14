import type { ActionResult } from "@/app/lib/global/actionResult";

export type UploadProductPhotoInput = {
  /** Missing for a product that was never saved. */
  productId?: string;
  file: File;
  /** "Try again", which the review state below lets through. */
  retry: boolean;
  /** From 0 to 100. */
  onProgress: (percent: number) => void;
  signal: AbortSignal;
  /** The development state switch (app/helpers/global/getMockScenario.ts). */
  scenario: string;
};

export type UploadProductPhotoResult = ActionResult<{ id: string }, "FAILED">;

const SAMPLE_STEPS = 10;
const SAMPLE_STEP_MS = 150;
const SAMPLE_FAILS_AT_STEP = 6;
let samplePhotos = 0;

/*
  Uploads one photo of a product (build notes 6, Photos).

  SWAP POINT: POST /api/vendor/products/{id}/images, multipart, with the file as
  `image`. The API takes photos only for a product that exists, so a new
  product's photos need an answer from the backend first. So do a saved
  product's: the API adds a photo at once, but a removed one is only deleted
  when the form is saved, so replacing one of 8 would be refused as a 9th
  (specs/001-remaining-screens/contracts/api-gaps.md). fetch() doesn't report
  how much was sent, so the progress needs XMLHttpRequest. An aborted upload
  answers FAILED: whoever aborted it no longer reads the answer. The state
  "?mock=uploadFailed" fails every first try.
*/
export async function uploadProductPhoto({
  retry,
  onProgress,
  signal,
  scenario,
}: UploadProductPhotoInput): Promise<UploadProductPhotoResult> {
  for (let step = 1; step <= SAMPLE_STEPS; step += 1) {
    await new Promise((resolve) => setTimeout(resolve, SAMPLE_STEP_MS));
    if (signal.aborted) return { ok: false, code: "FAILED" };
    if (scenario === "uploadFailed" && !retry && step === SAMPLE_FAILS_AT_STEP) {
      return { ok: false, code: "FAILED" };
    }
    onProgress((step / SAMPLE_STEPS) * 100);
  }
  samplePhotos += 1;
  return { ok: true, data: { id: `local-photo-${samplePhotos}` } };
}
