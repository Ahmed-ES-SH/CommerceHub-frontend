import { useTranslation } from "@/app/hooks/global/useTranslations";

/* Who made a status change. An account that no longer exists has no name to show. */
export default function AdminStoreActor({ name }: { name: string | null }) {
  const formerAdmin = useTranslation("adminStores.details.history.formerAdmin");
  return name === null ? formerAdmin : <bdi>{name}</bdi>;
}
