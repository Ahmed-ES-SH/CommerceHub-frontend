import { cn } from "@/app/lib/global/utils";

type StreetShutterProps = {
  /** Shown on the slats while the shutter is down. */
  label: string;
  down: boolean;
  /** The open window's label runs across; closed fronts run it down. */
  wide: boolean;
  /** Bump to pass the shutter down and up while the window changes. */
  passKey: number;
  /** Milliseconds before this front's shutter rolls up on load; null after. */
  entranceDelay: number | null;
};

/*
  The roll-up shutter (DESIGN.md, The Shutter): a 10px housing of slats in
  the store's color that rolls down for "no match", passes down and up when
  a window changes, and rolls up front by front on load. Decorative.
*/
export default function StreetShutter({ label, down, wide, passKey, entranceDelay }: StreetShutterProps) {
  const rising = passKey === 0 && entranceDelay !== null;
  return (
    <div
      key={passKey}
      aria-hidden="true"
      style={rising ? { animationDelay: `${entranceDelay}ms` } : undefined}
      className={cn(
        "shutter-slats absolute inset-x-0 top-0 z-3 grid h-2.5 place-items-center overflow-hidden transition-[height] duration-800 ease-street",
        down && "h-full",
        passKey > 0 && "animate-shutter-pass",
        rising && "animate-shutter-rise",
      )}
    >
      {label && (
        <span
          className={cn(
            "max-h-[86%] overflow-hidden rounded-md bg-night-ink text-[0.86rem] leading-[1.25] font-bold text-ellipsis text-canvas-white transition-opacity delay-350 duration-250",
            wide
              ? "max-w-[86%] px-3.5 py-2 text-center"
              : "writing-vertical px-1.5 py-2.5 whitespace-nowrap max-md:max-w-[86%] max-md:px-2.5 max-md:py-[5px] max-md:[writing-mode:horizontal-tb] md:rtl:max-w-[72px] md:rtl:whitespace-normal md:rtl:[writing-mode:horizontal-tb] md:rtl:text-center",
            down ? "opacity-100" : "opacity-0",
          )}
        >
          {label}
        </span>
      )}
      <span className="absolute inset-x-0 bottom-0 h-[7px] bg-[color-mix(in_oklab,var(--store-c)_40%,var(--night-ink))]" />
    </div>
  );
}
