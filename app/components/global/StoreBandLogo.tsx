import Image from "next/image";
import type { StoreCard } from "@/app/lib/global/catalogTypes";

/*
  A store's logo on its name band, whole on a white tile (build notes 19).
  Nothing for a store without one. The alt text is empty, because the store's
  name stands beside it.
*/
export default function StoreBandLogo({ logo }: { logo: StoreCard["logo"] }) {
  if (!logo) return null;

  return (
    <Image
      src={logo.urls}
      alt=""
      width={40}
      height={40}
      unoptimized
      className="size-9 flex-none rounded-lg bg-canvas-white object-contain p-1 md:size-10"
    />
  );
}
