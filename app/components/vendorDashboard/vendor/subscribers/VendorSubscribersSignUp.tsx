"use client";

import { CircleAlert } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import StoreNewsletterSection from "@/app/components/global/storeSections/StoreNewsletterSection";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { PublishedNewsletter } from "@/app/lib/dashboard/subscriberTypes";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  "Where shoppers sign up" (build notes 21): the storefront's own section with
  its published texts. It is inert, so nobody signs up from the dashboard.
  Without the section, or with a suspended store, the panel says that nobody
  can sign up. A suspended store can't edit its page, so it gets no button.
*/
export default function VendorSubscribersSignUp({
  locale,
  store,
  newsletter,
  suspended,
}: {
  locale: Locale;
  store: StoreCard;
  newsletter: PublishedNewsletter | null;
  suspended: boolean;
}) {
  const t = useTranslation("subscribers.signUp");

  return (
    <section
      aria-labelledby="subscriber-sign-up"
      className="flex min-w-0 flex-col items-start gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <h2 id="subscriber-sign-up" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
        {t.title}
      </h2>
      {(suspended || !newsletter) && (
        <p className="flex items-start gap-2.5 text-[0.96rem] font-semibold text-night-ink">
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" focusable="false" />
          {suspended ? t.suspended : t.removed}
        </p>
      )}
      {newsletter && (
        <div
          role="img"
          aria-label={formatMessage(t.preview, { heading: isolate(newsletter.props.heading) })}
          className="w-full overflow-hidden rounded-xl border border-kerb-line"
        >
          <div inert>
            <StoreNewsletterSection
              narrow
              store={store}
              locale={locale}
              sectionId={newsletter.id}
              data={newsletter.props}
            />
          </div>
        </div>
      )}
      {!suspended && (
        <PillLink
          variant="line"
          href={routes.vendor.landingPage(
            locale,
            newsletter ? { section: newsletter.id } : { add: "newsletter_cta" },
          )}
          className="min-h-11"
        >
          {newsletter ? t.edit : t.add}
        </PillLink>
      )}
    </section>
  );
}
