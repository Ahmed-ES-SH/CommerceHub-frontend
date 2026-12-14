import type { ReactNode } from "react";

export type ErrorSummaryItem = {
  id: string;
  label: ReactNode;
};

type ErrorSummaryProps = {
  title: ReactNode;
  errors: ErrorSummaryItem[];
};

export default function ErrorSummary({ title, errors }: ErrorSummaryProps) {
  if (errors.length === 0) return null;

  return (
    <div role="alert" className="rounded-[10px] border-2 border-error-brick p-4 text-error-brick">
      <p className="mb-2 font-semibold">{title}</p>
      <ul className="m-0 list-disc ps-6">
        {errors.map((error) => (
          <li key={error.id}>
            <a
              href={`#${encodeURIComponent(error.id)}`}
              className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
              onClick={(event) => {
                event.preventDefault();
                document.getElementById(error.id)?.focus();
              }}
            >
              {error.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
