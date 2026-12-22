import { connection, type NextRequest } from "next/server";
import { bffUnauthenticated } from "@/app/helpers/global/bffResponse";
import { answerWithOrderState } from "@/app/helpers/website/answerWithOrderState";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

type OrderRouteContext = { params: Promise<{ number: string }> };

/** GET /bff/orders/{number}/status: where the order stands. It confirms nothing. */
export async function GET(request: NextRequest, { params }: OrderRouteContext) {
  // Never prepared at build time: the answer belongs to one visitor.
  await connection();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const { number } = await params;

  return answerWithOrderState(request, number, { method: "GET", action: "status", token });
}
