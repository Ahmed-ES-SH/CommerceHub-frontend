import { MapPin } from "lucide-react";

type ErrorPageEmptySpaceProps = {
  /** The words that say what does not stand here. */
  label: string;
};

/*
  The empty space in the street: a dashed cobalt outline with a pin and the
  words that say what is missing. Below 820px it becomes a strip, like the
  closed shopfronts.
*/
export default function ErrorPageEmptySpace({ label }: ErrorPageEmptySpaceProps) {
  return (
    <div className="flex h-full min-h-[240px] w-full flex-col items-center justify-center gap-4 rounded-t-2xl border-2 border-dashed border-awning-cobalt bg-canvas-white px-5 text-center max-md:min-h-[66px] max-md:flex-row max-md:gap-3 max-md:rounded-lg">
      <MapPin aria-hidden="true" className="size-16 flex-none stroke-[1.8] text-awning-cobalt max-md:size-6" />
      <p className="px-3 text-tool-title text-awning-cobalt max-md:text-[1.05rem]">{label}</p>
    </div>
  );
}
