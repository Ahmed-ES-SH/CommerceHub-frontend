import type { BffAnswer } from "@/app/helpers/global/sendToBff";
import type { AdminCategoryAnswer } from "@/app/lib/dashboard/adminCategoryTypes";

type RefusalCode = Extract<AdminCategoryAnswer, { ok: false }>["code"];

function keptCode(code: string): code is RefusalCode {
  return code === "VALIDATION_FAILED" || code === "CATEGORY_IN_USE" || code === "DEMO_READ_ONLY";
}

export function categoryRefusal(
  answer: Exclude<BffAnswer, { kind: "ok" }>,
): { ok: false; code: RefusalCode } {
  if (answer.kind === "refused" && keptCode(answer.code)) {
    return { ok: false, code: answer.code };
  }
  return { ok: false, code: "FAILED" };
}
