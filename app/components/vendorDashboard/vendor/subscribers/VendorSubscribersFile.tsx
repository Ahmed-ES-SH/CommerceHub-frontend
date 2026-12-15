"use client";

import { Info } from "lucide-react";
import VendorSubscribersFileDrawing from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersFileDrawing";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Subscriber } from "@/app/lib/dashboard/subscriberTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  "What's in the file" (build notes 21). A phone has one line instead of the
  drawing. After the first export the panel asks for a new file before each
  newsletter, because people who unsubscribe later stay in an old one.
*/
export default function VendorSubscribersFile({
  locale,
  newest,
  hasExported,
}: {
  locale: Locale;
  newest: Subscriber[];
  hasExported: boolean;
}) {
  const t = useTranslation("subscribers.file");

  return (
    <section
      aria-labelledby="subscriber-file"
      className="flex min-w-0 flex-1 flex-col gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <h2 id="subscriber-file" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
        {t.title}
      </h2>
      <div className="flex flex-col gap-4 max-sm:hidden">
        <VendorSubscribersFileDrawing locale={locale} rows={newest} />
        <p className="text-[0.94rem] text-dusk-ink">{t.text}</p>
      </div>
      <p className="text-[0.94rem] text-dusk-ink sm:hidden">{t.short}</p>
      {hasExported && (
        <p className="flex items-start gap-2.5 text-[0.94rem] font-semibold text-night-ink">
          <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" focusable="false" />
          {t.again}
        </p>
      )}
    </section>
  );
}
