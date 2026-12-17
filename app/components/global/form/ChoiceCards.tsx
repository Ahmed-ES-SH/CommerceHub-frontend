import type { ComponentProps, ReactNode } from "react";
import FieldError from "@/app/components/global/form/FieldError";

export type ChoiceCardOption = {
  value: string;
  label: ReactNode;
  description?: ReactNode;
};

type RadioProps = Omit<ComponentProps<"input">, "type" | "value" | "checked" | "id">;

export type ChoiceCardsProps = RadioProps & {
  id: string;
  label: ReactNode;
  options: ChoiceCardOption[];
  columns?: 2 | 3;
  value?: string;
  error?: ReactNode;
  hint?: ReactNode;
};

export default function ChoiceCards({
  id,
  label,
  options,
  columns = 2,
  value,
  error,
  hint,
  className,
  ...props
}: ChoiceCardsProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [props["aria-describedby"], hint ? hintId : undefined, error ? errorId : undefined]
    .filter(Boolean)
    .join(" ");

  return (
    <fieldset className="m-0 min-w-0 border-0 p-0" aria-describedby={describedBy || undefined}>
      <legend className="mb-2 min-h-6 text-[0.9rem] font-semibold">{label}</legend>
      <div className={`grid gap-3 ${columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {options.map((option, index) => {
          const optionId = index === 0 ? id : `${id}-${index}`;
          return (
            <label
              key={option.value}
              htmlFor={optionId}
              className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-[10px] border-[1.5px] border-dusk-ink p-3 has-[:checked]:border-awning-cobalt has-[:checked]:bg-pavement focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-awning-cobalt ${className ?? ""}`}
            >
              <input
                {...props}
                id={optionId}
                type="radio"
                value={option.value}
                checked={value === undefined ? undefined : value === option.value}
                className="mt-1 size-4 shrink-0 accent-awning-cobalt"
              />
              <span className="grid gap-1">
                <span className="font-semibold">{option.label}</span>
                {option.description && <span className="text-sm text-dusk-ink">{option.description}</span>}
              </span>
            </label>
          );
        })}
      </div>
      {error && <FieldError id={errorId} className="mt-2">{error}</FieldError>}
      {hint && <p id={hintId} className="mb-0 mt-2 text-[0.85rem] text-dusk-ink">{hint}</p>}
    </fieldset>
  );
}
