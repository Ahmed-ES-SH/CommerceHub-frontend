import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreHistory } from "@/app/lib/dashboard/adminTypes";

/* Who made a status change: the platform itself, a person, or an account that no longer exists. */
export default function AdminStoreActor({ actor }: { actor: AdminStoreHistory["actor"] }) {
  const t = useTranslation("adminStores.details.history");
  if (actor.kind === "system") return <bdi>{t.system}</bdi>;
  if (actor.name !== null) return <bdi>{actor.name}</bdi>;
  return actor.kind === "vendor" ? t.formerSeller : t.formerAdmin;
}
