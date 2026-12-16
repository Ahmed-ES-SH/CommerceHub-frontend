"use client";

import { ChevronDown } from "lucide-react";
import { useId } from "react";
import { cn } from "@/app/lib/global/utils";

type ListFilterSelectProps = {
  /** The filter's name, shown inside the pill before its current value. */
  label: string;
  /** The chosen option's value; the empty string is the default and not active. */
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
};

/*
  One filter select in a dashboard list toolbar: a native <select> laid over
  the whole pill so every part of it opens the list, with the label and the
  chosen value drawn inside. When the value is not the default, the border
  turns Night Ink and the value turns bold.
*/
export default function ListFilterSelect({
  label,
  value,
  options,
  onChange,
}: ListFilterSelectProps) {
  const id = useId();
  const selected = options.find((option) => option.value === value) ?? options[0];
  const active = value !== "";

  return (
    <div
      className={cn(
        "relative inline-flex h-10 items-center rounded-full border-[1.5px] bg-canvas-white transition-colors duration-150 has-[select:focus-visible]:outline-3 has-[select:focus-visible]:outline-offset-2 has-[select:focus-visible]:outline-awning-cobalt pointer-coarse:h-11",
        active ? "border-night-ink" : "border-dusk-ink",
      )}
    >
      <label
        htmlFor={id}
        className="pointer-events-none flex items-center gap-1 whitespace-nowrap ps-3.5 pe-8 text-[0.9rem] text-night-ink"
      >
        <span className="text-dusk-ink">{label}:</span>
        <span className={cn(active && "font-bold")}>{selected?.label ?? value}</span>
      </label>
      <ChevronDown
        className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-night-ink"
        aria-hidden="true"
        focusable="false"
      />
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="absolute inset-0 size-full cursor-pointer appearance-none rounded-full opacity-0"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
