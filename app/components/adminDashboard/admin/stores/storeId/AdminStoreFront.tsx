import Image from "next/image";
import AdminStorePanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStorePanel";
import StoreName from "@/app/components/global/StoreName";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";
import { cn } from "@/app/lib/global/utils";

type ShutterLabel = "openingSoon" | "unavailable";

const SHUTTERS: Record<AdminStoreDetails["status"], { height: string; label: ShutterLabel | null }> = {
  pending: { height: "h-[28%]", label: "openingSoon" },
  rejected: { height: "h-[28%]", label: "openingSoon" },
  active: { height: "h-0", label: null },
  suspended: { height: "h-full", label: "unavailable" },
};

/*
  The front as the street shows it (build notes 11): the shutter is a
  quarter down before the store opens, up while it is open and all the way
  down when it is suspended. The shared StoreFrontPreview has one fixed
  shutter and no photos, so this page draws its own.
*/
export default function AdminStoreFront({ store }: { store: AdminStoreDetails }) {
  const t = useTranslation("adminStores.details.front");
  const shutter = SHUTTERS[store.status];

  return (
    <AdminStorePanel
      id="store-front-title"
      title={t.title}
      className="border border-kerb-line bg-canvas-white lg:col-span-4"
    >
      <div style={storeThemeStyle(store.theme)} className="flex flex-1 flex-col">
        <div className="flex h-[72px] flex-none items-center justify-center rounded-t-lg bg-store px-4 text-store-on">
          <StoreName store={store} role="fascia" className="min-w-0 truncate" />
        </div>
        <div className="relative min-h-[300px] flex-1 overflow-hidden border-x-12 border-store bg-store-tint max-sm:min-h-[200px] max-sm:border-x-8">
          <div className="absolute inset-x-0 bottom-0 grid h-[68%] grid-cols-3 gap-3.5 px-4 max-sm:gap-2 max-sm:px-2">
            {store.window_photos.map((photo) => (
              <div key={photo.id} className="relative overflow-hidden rounded-t-lg bg-canvas-white">
                <Image src={photo.url} alt="" fill sizes="(max-width: 1024px) 30vw, 18vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="glass-reflection pointer-events-none absolute inset-0 z-2" />
          <div
            className={cn(
              "shutter-slats absolute inset-x-0 top-0 z-3 grid place-items-center overflow-hidden transition-[height] duration-800 ease-street",
              shutter.height,
            )}
          >
            {shutter.label && (
              <p className="rounded-md bg-night-ink px-3 py-[7px] text-[0.86rem] leading-[1.25] font-bold text-canvas-white">
                {t[shutter.label]}
              </p>
            )}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[7px] bg-[color-mix(in_oklab,var(--store-c)_40%,var(--night-ink))]"
            />
          </div>
        </div>
        <div aria-hidden="true" className="kerb h-2.5 flex-none bg-kerb-deep" />
      </div>
    </AdminStorePanel>
  );
}
