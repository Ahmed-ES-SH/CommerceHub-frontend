import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The title of the landing page builder (build notes 19) and the way to the
  store theme. The address is a path, so it keeps its own direction inside
  the Arabic sentence.
*/
export default function LandingPageHeading({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const t = getTranslations(locale, "landingPage").heading;
  const path = `/s/${slug}`;

  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-headline text-night-ink">{t.title}</h1>
        <p className="text-[0.98rem] text-dusk-ink">
          {richMessage(t.subtitle, { path: <bdi dir="ltr">{path}</bdi> })}
        </p>
      </div>
      <PillLink href={routes.vendor.theme(locale)} variant="line" className="min-h-11">
        {t.theme}
      </PillLink>
    </div>
  );
}
