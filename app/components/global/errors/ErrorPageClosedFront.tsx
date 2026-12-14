import type { CSSProperties } from "react";

type ErrorPageClosedFrontProps = {
  /** The words on the half-down shutter. */
  label: string;
};

/*
  The front that never opened: the shape of a shopfront with the shutter
  half down and the words that say so. It stands in for the empty space in
  the street of the general error page.
*/
export default function ErrorPageClosedFront({ label }: ErrorPageClosedFrontProps) {
  return (
    <div
      style={{ "--store-c": "var(--night-ink)" } as CSSProperties}
      className="flex h-full w-full flex-col overflow-hidden rounded-t-lg max-md:rounded-lg"
    >
      <div aria-hidden="true" className="h-14 flex-none rounded-t-lg bg-night-ink max-md:rounded-t-lg" />
      <div className="relative flex-1 overflow-hidden border-x-8 border-night-ink bg-pavement-deep">
        <div aria-hidden="true" className="glass-reflection pointer-events-none absolute inset-0 z-2" />
        <div className="shutter-slats absolute inset-x-0 top-0 z-3 grid h-1/2 place-items-center overflow-hidden">
          <span className="rounded-md bg-night-ink px-3 py-[7px] text-center text-[0.86rem] leading-[1.25] font-bold text-canvas-white">
            {label}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[7px] bg-[color-mix(in_oklab,var(--store-c)_40%,var(--night-ink))]"
          />
        </div>
      </div>
    </div>
  );
}
