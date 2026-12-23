import "server-only";
import { toAdminStoreDetails } from "@/app/helpers/dashboard/adminStoreMappers";
import { readPrivateApi } from "@/app/helpers/dashboard/readPrivateApi";
import { recordId } from "@/app/helpers/global/recordId";
import { apiAdminStoreDetailsAnswerSchema } from "@/app/lib/dashboard/adminStoreSchemas";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";

/** One store by its id; null when there is no such store. A store that can't be read throws. */
export async function getAdminStore(storeId: string): Promise<AdminStoreDetails | null> {
  const id = recordId(storeId);
  if (id === null) return null;

  const answer = await readPrivateApi(`/api/admin/stores/${id}`, apiAdminStoreDetailsAnswerSchema);
  if (answer.kind === "ok") return toAdminStoreDetails(answer.data.data);
  if (answer.kind === "refused" && answer.status === 404) return null;
  throw new Error("The admin store did not load.");
}
