import "server-only";
import * as z from "zod/mini";
import { callLaravel, type LaravelAnswer } from "@/app/lib/global/laravelApi";
import type { Locale } from "@/app/lib/global/locales";
import { meSchema, type Me } from "@/app/lib/global/me";

/** Laravel's answer wherever it sends the signed-in person. */
export const meAnswerSchema = z.object({ data: meSchema });

/** Asks Laravel whose token this is. */
export async function fetchMe(request: {
  token: string;
  clientIp: string | null;
  locale?: Locale;
}): Promise<LaravelAnswer<Me>> {
  const answer = await callLaravel({ method: "GET", path: "/api/me", ...request }, meAnswerSchema);
  return answer.kind === "ok" ? { kind: "ok", data: answer.data.data } : answer;
}
