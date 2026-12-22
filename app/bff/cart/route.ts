import { connection, type NextRequest } from "next/server";
import { bffUnauthenticated } from "@/app/helpers/global/bffResponse";
import { answerWithCart } from "@/app/helpers/website/answerWithCart";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

/** GET /bff/cart: the saved cart of the signed-in person. */
export async function GET(request: NextRequest) {
  // Never prepared at build time: the answer belongs to one visitor.
  await connection();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();

  return answerWithCart(request, { method: "GET", path: "/api/cart", token });
}
