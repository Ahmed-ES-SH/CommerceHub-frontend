import { cva, type VariantProps } from "class-variance-authority";

/*
  Pill buttons (DESIGN.md, Buttons): full pill, 2px border, 700 weight,
  150ms color change, 1px press. One marigold "accent" per region; every
  other action is a Night Ink "line" (38px) or "lineSmall" (34px), both at
  least 44px on coarse pointers. "quiet" has no outline, for the way out
  beside an accent. Used by PillButton and PillLink.
*/
export const pillButton = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border-2 font-bold leading-none whitespace-nowrap no-underline transition-colors duration-150 ease-out active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
  {
    variants: {
      variant: {
        accent:
          "h-[46px] border-transparent bg-marigold px-[22px] text-[0.98rem] text-night-ink hover:bg-marigold-deep",
        line: "h-[38px] border-night-ink bg-transparent px-4 text-[0.9rem] text-night-ink hover:bg-night-ink hover:text-canvas-white pointer-coarse:min-h-11",
        lineSmall:
          "h-[34px] border-night-ink bg-transparent px-[13px] text-[0.86rem] text-night-ink hover:bg-night-ink hover:text-canvas-white pointer-coarse:h-11",
        quiet:
          "h-[38px] border-transparent bg-transparent px-3 text-[0.9rem] text-night-ink hover:bg-pavement-deep pointer-coarse:min-h-11",
      },
    },
    defaultVariants: { variant: "line" },
  },
);

/*
  The <span> around a pill's children. Plain words stay one line of text, so
  the spaces around a <bdi> name survive. With an icon as a direct child it
  becomes a row: the pill's own gap (6px unless the caller sets one) is the
  only space between the parts, so margins on them don't count.
*/
export const pillContentClass =
  "has-[>svg]:inline-flex has-[>svg]:items-center has-[>svg]:gap-[inherit] has-[>svg]:[&>*]:mx-0 [&>svg]:shrink-0";

export type PillVariant = NonNullable<VariantProps<typeof pillButton>["variant"]>;
