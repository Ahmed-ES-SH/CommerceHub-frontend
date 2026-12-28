import { connection, NextResponse, type NextRequest } from "next/server";
import { fromVisitor } from "@/app/helpers/dashboard/answerWithStore";
import { bffFailure, bffUnauthenticated } from "@/app/helpers/global/bffResponse";
import { callLaravelForCsv, type LaravelFile } from "@/app/lib/global/laravelApi";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

/** Laravel builds the whole file before it sends it: more time than a read. */
const EXPORT_TIMEOUT_MS = 20_000;

export const maxDuration = 30;

/** The file as Laravel sends it, with only the headers that the page needs. */
function passedOn({ body, contentType, contentLength, headers }: LaravelFile): NextResponse {
  const fileHeaders = new Headers({ "Content-Type": contentType, "Cache-Control": "no-store" });
  if (contentLength) fileHeaders.set("Content-Length", contentLength);
  const subscriberCount = headers.get("x-subscriber-count");
  if (subscriberCount) fileHeaders.set("X-Subscriber-Count", subscriberCount);
  return new NextResponse(body, { headers: fileHeaders });
}

/** GET /bff/vendor/newsletter-subscribers/export: Laravel's CSV file, byte for byte. */
export async function GET(request: NextRequest) {
  // Never prepared at build time: the answer belongs to one visitor.
  await connection();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();

  const answer = await callLaravelForCsv(
    fromVisitor(request, {
      method: "GET",
      path: "/api/vendor/newsletter-subscribers/export",
      token,
      timeoutMs: EXPORT_TIMEOUT_MS,
    }),
  );
  return answer.kind === "ok" ? passedOn(answer.data) : bffFailure(answer);
}
