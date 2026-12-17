"use client";

import { CircleAlert, Download, LoaderCircle } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import type { ExportStatus } from "@/app/hooks/dashboard/useSubscribersExport";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/*
  "Export CSV" and what went wrong with it (build notes 21). The button stays
  focusable while the file is prepared, so the keyboard keeps its place. The
  failure text stays under the button and never widens the heading's row.
*/
export default function VendorSubscribersExport({
  status,
  onExport,
  className,
}: {
  status: ExportStatus;
  onExport: () => void;
  className?: string;
}) {
  const t = useTranslation("subscribers.export");
  const preparing = status === "preparing";
  const Icon = preparing ? LoaderCircle : Download;

  return (
    <div className={cn("flex flex-col items-end gap-1", className)}>
      <PillButton variant="accent" aria-disabled={preparing} onClick={onExport}>
        <span className="inline-flex items-center gap-2">
          <Icon
            className={cn("size-5", preparing && "motion-safe:animate-spin")}
            aria-hidden="true"
            focusable="false"
          />
          {preparing ? t.preparing : t.button}
        </span>
      </PillButton>
      <span role="status" className="sr-only">
        {preparing && t.preparing}
      </span>
      {status === "failed" && (
        <p
          role="alert"
          className="flex max-w-56 items-center gap-1.5 text-end text-[0.82rem] font-semibold text-error-brick"
        >
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" focusable="false" />
          {t.failed}
        </p>
      )}
    </div>
  );
}
