import { cn } from "@/app/lib/global/utils";
import { productIcons, type ProductIconName } from "@/app/lib/website/productIcons";

type ProductIconProps = {
  name: ProductIconName;
  /** Stroke width on the 100-unit grid: 4.5 in wells, 4 on plinths, 5 small. */
  stroke?: number;
  className?: string;
};

// A product's line icon: stroked in currentColor (set text-store-tx), white fill.
export default function ProductIcon({ name, stroke = 4.5, className }: ProductIconProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("block fill-canvas-white stroke-current", className)}
      strokeWidth={stroke}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      {productIcons[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
