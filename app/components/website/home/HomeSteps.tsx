"use client";

import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

type HomeStepsProps = {
  /** Side by side from 820px up, for an empty cart; one under the other beside the bags. */
  inOneRow: boolean;
};

/*
  DESIGN.md, Steps: a true sequence, so it is numbered. 52px circles with a
  2px Night Ink ring and an Anybody numeral, then a title and a line. In one
  row between 820 and 1080px the numeral stands above its title.
*/
export default function HomeSteps({ inOneRow }: HomeStepsProps) {
  const locale = useLocale();
  const steps = Object.values(useTranslation("home.cart.steps"));

  return (
    <ol className={cn("grid gap-[26px]", inOneRow && "md:grid-cols-3")}>
      {steps.map((step, index) => (
        <li
          key={step.title}
          className={cn(
            "scroll-stock grid grid-cols-[52px_1fr] gap-[18px]",
            inOneRow && "md:max-lg:grid-cols-1 md:max-lg:content-start md:max-lg:gap-2",
          )}
        >
          <span
            aria-hidden="true"
            className="grid size-[52px] place-items-center rounded-full border-2 border-night-ink font-heading text-[1.3rem] font-[850] [font-stretch:130%]"
          >
            {formatNumber(index + 1, locale)}
          </span>
          <div>
            <h3 className="mt-1 mb-1 text-[1.2rem] font-bold">{step.title}</h3>
            <p className="max-w-[42ch] text-dusk-ink">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
