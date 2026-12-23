import "server-only";
import { adminStoreId } from "@/app/helpers/dashboard/adminStoreId";
import { toAdminStoreDetails } from "@/app/helpers/dashboard/adminStoreMappers";
import { readAdminApi } from "@/app/helpers/dashboard/readAdminApi";
import { apiAdminStoreDetailsAnswerSchema } from "@/app/lib/dashboard/adminStoreSchemas";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";

/** One store by its id; null when there is no such store. A store that can't be read throws. */
export async function getAdminStore(storeId: string): Promise<AdminStoreDetails | null> {
  const id = adminStoreId(storeId);
  if (id === null) return null;

  const answer = await readAdminApi(`/api/admin/stores/${id}`, apiAdminStoreDetailsAnswerSchema);
  if (answer.kind === "ok") return toAdminStoreDetails(answer.data.data);
  if (answer.kind === "refused" && answer.status === 404) return null;
  throw new Error("The admin store did not load.");
}
