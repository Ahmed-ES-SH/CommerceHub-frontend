import { CircleAlert } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* A link that cannot be trusted names no store and no address (build notes 21). */
export default function UnsubscribeInvalidPanel({ homeHref }: { homeHref: string }) {
  const t = useTranslation("unsubscribe.invalid");

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 rounded-2xl bg-canvas-white p-6 max-sm:p-4">
      <div className="flex items-start gap-4">
        <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-pavement text-night-ink">
          <CircleAlert className="size-6" />
        </span>
        <div className="flex flex-col gap-2">
          <p className="text-[1.02rem] text-night-ink">{t.text}</p>
          <p className="text-[0.98rem] text-dusk-ink">{t.hint}</p>
        </div>
      </div>
      <PillLink href={homeHref} variant="accent" className="min-h-12 w-full sm:w-auto sm:self-start sm:px-6">
        {t.goHome}
      </PillLink>
    </div>
  );
}
