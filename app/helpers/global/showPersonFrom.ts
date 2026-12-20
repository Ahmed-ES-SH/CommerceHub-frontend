import * as z from "zod/mini";
import { meSchema, type Me } from "@/app/lib/global/me";
import { showSignedInPerson } from "@/app/lib/global/sessionStore";

const personSchema = z.object({ data: meSchema });

/** Shows the person that a /bff answer holds, in every tab. Null when the answer holds none. */
export function showPersonFrom(body: unknown): Me | null {
  const answer = personSchema.safeParse(body);
  if (!answer.success) return null;
  showSignedInPerson(answer.data.data);
  return answer.data.data;
}
