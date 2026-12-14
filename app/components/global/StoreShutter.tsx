import type { CSSProperties } from "react";

type StoreShutterProps = {
  /** Milliseconds after load before the shutter starts rolling up. */
  delay?: number;
};

/*
  The entrance shutter of a store's front (DESIGN.md, The Shutter): it
  starts down over the glass and rolls up once (800ms, ease-out) into its
  10px housing. Needs the store's --store-c on an ancestor and a positioned,
  overflow-hidden glass. With reduced motion the animation is off, so the
  shutter simply starts up. Decorative.
*/
export default function StoreShutter({ delay = 300 }: StoreShutterProps) {
  return (
    <div
      aria-hidden="true"
      style={{ animationDelay: `${delay}ms` } as CSSProperties}
      className="shutter-slats pointer-events-none absolute inset-x-0 top-0 z-3 h-2.5 animate-shutter-rise overflow-hidden"
    >
      <span className="absolute inset-x-0 bottom-0 h-[7px] bg-[color-mix(in_oklab,var(--store-c)_40%,var(--night-ink))]" />
    </div>
  );
}
