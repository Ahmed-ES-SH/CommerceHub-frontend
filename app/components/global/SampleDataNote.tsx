import { Info } from "lucide-react";

/*
  The line at the top of a dashboard page, or of a part of it, that still shows
  sample data. Whoever connects the page or the part removes the line. Each
  dashboard wraps it with its own text.
*/
export default function SampleDataNote({ text }: { text: string }) {
  return (
    <p className="flex items-start gap-2.5 text-[0.95rem] font-semibold text-night-ink print:hidden">
      <Info className="mt-0.5 size-5 flex-none" aria-hidden="true" focusable="false" />
      <span>{text}</span>
    </p>
  );
}
