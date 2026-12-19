"use client";

import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import PillButton from "@/app/components/global/PillButton";
import { countInside } from "@/app/helpers/dashboard/adminCategoryTree";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_CATEGORY_IDS } from "@/app/lib/dashboard/adminCategoryIds";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

/*
  The title stands in every state. Only a loaded page knows the counts and can
  add a category. Hidden categories count too, because the list shows them.
*/
export default function AdminCategoriesHeading({
  tree = [],
  onAdd,
}: {
  tree?: AdminCategory[];
  onAdd?: () => void;
}) {
  const t = useTranslation("categories");
  const locale = useLocale();
  const summary = formatMessage(t.summary, {
    main: formatPlural(t.counts.main, tree.length, locale),
    inside: formatPlural(t.counts.inside, countInside(tree), locale),
  });

  return (
    <DashboardPageHeading
      title={t.title}
      description={tree.length > 0 ? summary : t.subtitle}
      action={
        onAdd && (
          <PillButton
            id={ADMIN_CATEGORY_IDS.add}
            variant="accent"
            aria-haspopup="dialog"
            onClick={onAdd}
            className="min-h-11 px-5"
          >
            {t.form.add}
          </PillButton>
        )
      }
    />
  );
}
