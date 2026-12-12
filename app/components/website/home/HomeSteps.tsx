import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  DESIGN.md, Steps: a true sequence, so it is numbered. 52px circles with a
  2px Night Ink ring and an Anybody numeral, then a title and a line.
*/
export default function HomeSteps({ locale }: { locale: Locale }) {
  const steps = Object.values(getTranslations(locale, "home").cart.steps);

  return (
    <ol className="grid gap-[26px]">
      {steps.map((step, index) => (
        <li key={step.title} className="grid grid-cols-[52px_1fr] gap-[18px]">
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
