import { Info } from "lucide-react";
import CreateStoreHero from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreHero";
import type { DemoVisitor } from "@/app/helpers/dashboard/sendNewStore";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* Instead of the form, for a shared demo account that can't open a store: why, and where to look. */
export default function CreateStoreDemo({ locale, who }: { locale: Locale; who: DemoVisitor }) {
  const t = getTranslations(locale, "createStore");

  return (
    <main id="main" className="flex-1">
      <CreateStoreHero title={t.hero.title} />
      <div className="site-wrap pt-section pb-section">
        <p className="m-0 flex max-w-2xl items-start gap-3 rounded-xl bg-canvas-white p-5 text-[1.05rem] text-night-ink">
          <Info className="mt-1 size-5 shrink-0" aria-hidden="true" focusable="false" />
          <span>{t.demo[who]}</span>
        </p>
      </div>
    </main>
  );
}
