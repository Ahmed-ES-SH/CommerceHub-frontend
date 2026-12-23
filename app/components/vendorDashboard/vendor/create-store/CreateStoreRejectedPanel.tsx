"use client";

import { CircleAlert } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The reason the admin gave for turning the store down (build notes 08). The
  words are the admin's own, so they keep their script.
*/
export default function CreateStoreRejectedPanel({ reason }: { reason: string | null }) {
  const t = useTranslation("createStore");

  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl border-2 border-error-brick bg-canvas-white p-5"
    >
      <CircleAlert
        className="mt-0.5 size-6 flex-none text-error-brick"
        aria-hidden="true"
        focusable="false"
      />
      <div className="flex flex-col gap-1">
        <h2 className="m-0 text-[1.05rem] font-bold text-error-brick">{t.rejected.title}</h2>
        {reason && (
          <p dir="auto" className="m-0 text-night-ink">
            {reason}
          </p>
        )}
      </div>
    </div>
  );
}
