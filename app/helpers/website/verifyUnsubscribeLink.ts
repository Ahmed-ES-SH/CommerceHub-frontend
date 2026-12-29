import "server-only";
import { headers } from "next/headers";
import { clientIp } from "@/app/helpers/global/clientIp";
import { secondsToWait } from "@/app/helpers/global/secondsToWait";
import { toStoreCard } from "@/app/helpers/website/catalogMappers";
import { callLaravel } from "@/app/lib/global/laravelApi";
import type {
  UnsubscribeLink,
  UnsubscribeLinkValues,
  UnsubscribeStore,
} from "@/app/lib/website/unsubscribe";
import { apiUnsubscribePageSchema, type ApiUnsubscribeStore } from "@/app/lib/website/unsubscribeSchemas";

/*
  Asks Laravel about an unsubscribe link (GET /api/newsletter/unsubscribe),
  which changes nothing. It reads the request, so it is never cached. The email
  is personal: nothing here writes it anywhere.
*/

function toUnsubscribeStore(store: ApiUnsubscribeStore): UnsubscribeStore {
  if (!store) return { state: "deleted" };
  if (!store.card) return { state: "closed", name: store.name };
  // Only a store that can sell has a card; the mapper's own status is a sample one.
  return { state: "open", store: { ...toStoreCard(store.card), status: "active" } };
}

/**
 * What the link of an email is worth. Only Laravel's 403 makes it a wrong
 * link: any other failure means it couldn't be checked.
 */
export async function verifyUnsubscribeLink({
  store,
  email,
  signature,
}: UnsubscribeLinkValues): Promise<UnsubscribeLink> {
  if (!store || !email || !signature) return { kind: "wrongLink" };
  const request: UnsubscribeLinkValues = { store, email, signature };

  const answer = await callLaravel(
    {
      method: "GET",
      path: `/api/newsletter/unsubscribe?${new URLSearchParams(request)}`,
      clientIp: clientIp(await headers()),
    },
    apiUnsubscribePageSchema,
  );
  if (answer.kind === "ok") {
    const { data } = answer.data;
    return { kind: "valid", email: data.email, store: toUnsubscribeStore(data.store), request };
  }
  if (answer.kind === "refused") {
    if (answer.status === 403 && answer.error.code === "FORBIDDEN") return { kind: "wrongLink" };
    if (answer.status === 429) return { kind: "tooMany", seconds: secondsToWait(answer.retryAfter) };
  }
  return { kind: "unchecked" };
}
