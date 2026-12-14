"use client";

import { Info } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useSession } from "@/app/hooks/global/useSession";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";

export default function AdminDemoStrip() {
  const session = useSession();
  const scenario = useMockScenario();
  const message = useTranslation("adminFrame.demoStrip");

  if (scenario !== "demo" && (session.status !== "signedIn" || !session.me.is_platform_admin || !session.me.is_demo)) {
    return null;
  }

  return (
    <aside className="sticky top-16 z-30 flex min-h-11 items-center gap-2 bg-marigold px-4 py-2 font-semibold text-night-ink">
      <Info className="size-5 flex-none" aria-hidden="true" focusable="false" />
      <p>{message}</p>
    </aside>
  );
}
