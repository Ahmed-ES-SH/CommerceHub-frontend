import { storeNameStyle, type StoreFaceId } from "@/app/lib/global/storeFaces";

/*
  The store's name in its face on its color, kept in sight under the site's
  header while the form is filled in. Only where the preview stands below the
  form; it repeats the preview, so screen readers skip it. Needs the store
  layer on an ancestor.
*/
export default function CreateStorePhoneStrip({ name, face }: { name: string; face: StoreFaceId }) {
  return (
    <div
      aria-hidden="true"
      className="sticky top-20 z-10 flex h-12 items-center justify-center overflow-hidden rounded-lg bg-store px-4 text-store-on sm:top-22 lg:hidden"
    >
      <bdi className="truncate py-2" style={storeNameStyle(face, "phoneStrip")}>
        {name}
      </bdi>
    </div>
  );
}
