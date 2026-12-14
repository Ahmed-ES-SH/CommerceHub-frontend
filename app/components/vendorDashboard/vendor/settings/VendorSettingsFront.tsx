import StoreFrontPreview from "@/app/components/global/StoreFrontPreview";
import { storeNameStyle, type StoreFaceId } from "@/app/lib/global/storeFaces";

/*
  The shopfront as shoppers see it (build notes 8): the fascia with the name
  in the store's own face, and the glass. A store that isn't open yet keeps
  its shutter down, as the preview of Create store does. Needs the store
  layer on an ancestor.
*/
export default function VendorSettingsFront({
  name,
  color,
  face,
  open,
  closedLabel,
}: {
  name: string;
  color: string;
  face: StoreFaceId;
  open: boolean;
  closedLabel: string;
}) {
  if (!open) {
    return <StoreFrontPreview name={name} color={color} face={face} openingSoon={closedLabel} className="h-52 w-full" />;
  }

  return (
    <div aria-hidden="true" className="flex h-52 w-full flex-col">
      <div className="flex h-[60px] flex-none items-center justify-center overflow-hidden rounded-t-lg bg-store px-3 text-store-on">
        <bdi className="block truncate" style={storeNameStyle(face, "fascia")}>
          {name}
        </bdi>
      </div>
      <div className="relative flex-1 overflow-hidden border-x-10 border-store bg-store-tint">
        <div className="glass-reflection pointer-events-none absolute inset-0 z-2" />
      </div>
      <div className="kerb -mx-2 h-2.5 bg-kerb-deep" />
    </div>
  );
}
