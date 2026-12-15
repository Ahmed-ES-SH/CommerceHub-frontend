import type { BagHandle } from "@/app/lib/global/catalogTypes";

type BagShapeProps = { handle: BagHandle; width: number; height: number };

/*
  The bag drawing (DESIGN.md, Cart Bags and Shapes): a tapered body in the
  store color, a darker side gusset, a lighter fold and a base strip, under
  one of four handles. Bags never mirror in Arabic. Needs --store-c set.
*/
export default function BagShape({ handle, width: w, height: h }: BagShapeProps) {
  const top = 6;
  const inset = handle === "box" ? 4 : 10;
  const cx = w / 2;

  return (
    <svg
      className="absolute inset-0 overflow-visible"
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      aria-hidden="true"
      focusable="false"
    >
      {handle === "tote" && (
        <path
          d={`M${w * 0.22} ${top + 14}C${w * 0.22} ${-h * 0.42} ${w * 0.78} ${-h * 0.42} ${w * 0.78} ${top + 14}`}
          className="fill-none stroke-[color-mix(in_srgb,var(--store-c)_85%,black)]"
          strokeWidth={12}
          strokeLinecap="round"
        />
      )}
      {handle === "rope" && (
        <g className="fill-night-ink stroke-night-ink">
          <path
            d={`M${cx - 26} ${top + 12}C${cx - 26} -52 ${cx + 26} -52 ${cx + 26} ${top + 12}`}
            fill="none"
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <circle cx={cx - 26} cy={top + 12} r={4} stroke="none" />
          <circle cx={cx + 26} cy={top + 12} r={4} stroke="none" />
        </g>
      )}
      {handle === "twist" && (
        <path
          d={`M${cx - 30} ${top + 10}C${cx - 32} -42 ${cx + 32} -42 ${cx + 30} ${top + 10}`}
          className="fill-none stroke-kraft"
          strokeWidth={7}
          strokeLinecap="round"
          strokeDasharray="3 2"
        />
      )}
      <path d={`M${inset} ${top}H${w - inset}L${w - 2} ${h}H2Z`} className="fill-store" />
      <path
        d={`M${w - inset} ${top}L${w - 2} ${h}L${w - 24} ${h}L${w - inset - 16} ${top + 10}Z`}
        className="fill-black opacity-13"
      />
      <path
        d={`M${inset} ${top}H${w - inset}L${w - inset - 1} ${top + 20}H${inset + 1}Z`}
        className="fill-canvas-white opacity-14"
      />
      <path d={`M2 ${h - 8}H${w - 2}V${h}H2Z`} className="fill-black opacity-10" />
      {handle === "box" && (
        <rect
          x={cx - 24}
          y={top + 12}
          width={48}
          height={13}
          rx={6.5}
          className="fill-pavement stroke-black/20"
        />
      )}
    </svg>
  );
}
