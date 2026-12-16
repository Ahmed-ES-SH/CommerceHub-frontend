import BagShape from "@/app/components/global/BagShape";
import ProductIcon from "@/app/components/global/ProductIcon";
import type { StoreRef } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";

const MARK_WIDTH = 96;

export default function CartBagMark({ store, icons }: { store: StoreRef; icons: ProductIconName[] }) {
  const { width, height, handle } = store.theme.bag;
  const markHeight = Math.round(MARK_WIDTH * height / width);
  return (
    <div className="flex flex-col items-center">
      <div className="relative pt-10" style={{ width: MARK_WIDTH }}>
        <div className="relative" style={{ width: MARK_WIDTH, height: markHeight }}>
          <div className="absolute inset-x-0 top-0 z-1 mx-auto flex w-fit -translate-y-[48%]">
            {icons.slice(0, 2).map((icon, index) => (
              <ProductIcon key={`${icon}-${index}`} name={icon} stroke={5} className="size-8 text-night-ink" />
            ))}
          </div>
          <BagShape handle={handle} width={MARK_WIDTH} height={markHeight} />
        </div>
      </div>
      <div className="kerb mt-1.5 w-24" />
    </div>
  );
}
