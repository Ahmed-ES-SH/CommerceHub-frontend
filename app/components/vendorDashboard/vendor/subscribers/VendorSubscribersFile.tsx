"use client";

import { Info } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  "What's in the file" (build notes 21): the three columns and one short line
  each, instead of the drawing. After the first export the panel asks for a
  new file before each newsletter, because people who unsubscribe later stay
  in an old one.
*/
export default function VendorSubscribersFile({ hasExported }: { hasExported: boolean }) {
  const t = useTranslation("subscribers.file");
  const columns = [t.columns.email, t.columns.signedUp, t.columns.unsubscribeLink];

  return (
    <section
      aria-labelledby="subscriber-file"
      className="flex min-w-0 flex-col gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <h2 id="subscriber-file" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
        {t.title}
      </h2>
      <p className="text-[0.94rem] text-dusk-ink">{t.text}</p>
      <dl className="m-0 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {columns.map(({ term, detail }) => (
          <div key={term} className="flex flex-col gap-1 border-t-2 border-kerb-line pt-3">
            <dt className="font-bold text-night-ink">{term}</dt>
            <dd className="m-0 text-sm text-dusk-ink">{detail}</dd>
          </div>
        ))}
      </dl>
      {hasExported && (
        <p className="flex items-start gap-2.5 text-[0.94rem] font-semibold text-night-ink">
          <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" focusable="false" />
          {t.again}
        </p>
      )}
    </section>
  );
}
