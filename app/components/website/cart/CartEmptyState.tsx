import { ShoppingBag } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import { useHomeHasFeatured } from "@/app/hooks/global/useHomeHasFeatured";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";

export default function CartEmptyState({ locale }: { locale: Locale }) {
  const t = useTranslation("cart");
  const hasFeatured = useHomeHasFeatured();
  return (
    <section
      className={cn(
        "mx-auto flex w-full max-w-3xl flex-col items-center gap-5 rounded-xl border-2 border-dashed",
        "border-kerb-line bg-canvas-white px-6 py-12 text-center sm:px-10",
      )}
    >
      <ShoppingBag aria-hidden="true" size={48} strokeWidth={1.5} className="text-night-ink" />
      <div className="flex flex-col gap-2">
        <h2 className="text-headline font-bold text-night-ink">{t.emptyTitle}</h2>
        <p className="max-w-prose text-dusk-ink">{t.emptyText}</p>
      </div>
      <PillLink
        href={routes.stores(locale)}
        variant="accent"
      >
        {t.browseStores}
      </PillLink>
      {hasFeatured && (
        <PillLink
          href={`${routes.home(locale)}#featured`}
          variant="lineSmall"
        >
          {t.seeFeatured}
        </PillLink>
      )}
    </section>
  );
}
