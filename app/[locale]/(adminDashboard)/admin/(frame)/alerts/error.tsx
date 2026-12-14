"use client";

import { useTranslation } from "@/app/hooks/global/useTranslations";

export default function AlertsError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const t = useTranslation("adminFrame.alertsPage");
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <p role="alert" className="rounded-xl border border-ink-mist bg-canvas-white p-6">{t.loadError}</p>
      <button onClick={retry} className="mt-4 min-h-11 rounded-lg bg-marigold px-4 font-semibold">{t.retry}</button>
    </main>
  );
}
