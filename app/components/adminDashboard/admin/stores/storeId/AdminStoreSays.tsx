import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import AdminStorePanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStorePanel";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";
import type { AdminStoreDetails, AdminStoreHistory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

const linkClass =
  "relative inline-block font-semibold text-awning-cobalt hover:underline after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']";

/* The store's own words and details, and who owns it. A masked owner's name is no link to Users. */
export default function AdminStoreSays({
  locale,
  store,
  askedFor,
}: {
  locale: Locale;
  store: AdminStoreDetails;
  askedFor?: AdminStoreHistory;
}) {
  const t = useTranslation("adminStores.details.says");
  const addressText = <bdi dir="ltr">/s/{store.slug}</bdi>;

  return (
    <AdminStorePanel id="store-says-title" title={askedFor ? t.now : t.details} className="order-3 lg:order-none">
      <p dir="auto" className="text-[1rem] leading-relaxed whitespace-pre-line wrap-anywhere text-night-ink">
        {store.description}
      </p>
      <dl className="grid grid-cols-[8rem_minmax(0,1fr)] gap-x-6 gap-y-3 sm:grid-cols-[10rem_minmax(0,1fr)]">
        <DetailRow label={t.address} align="baseline">
          {store.status === "active" ? (
            <Link
              href={routes.store(locale, store.slug)}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {addressText}
              <span className="sr-only"> {t.opensInNewTab}</span>
            </Link>
          ) : (
            addressText
          )}
        </DetailRow>
        <DetailRow label={t.logo} align={store.logo ? "center" : "baseline"}>
          {store.logo ? (
            <Image
              src={store.logo.urls}
              alt={formatMessage(t.logoAlt, { store: isolate(store.name) })}
              width={160}
              height={40}
              unoptimized
              className="h-10 w-auto"
            />
          ) : (
            <span className="text-[0.92rem] text-dusk-ink">{t.noLogo}</span>
          )}
        </DetailRow>
        <DetailRow label={t.owner} align="baseline">
          {store.owner.is_hidden ? (
            <bdi className="font-semibold">{store.owner.name}</bdi>
          ) : (
            <Link href={routes.admin.users(locale, { q: store.owner.name })} className={linkClass}>
              <bdi>{store.owner.name}</bdi>
            </Link>
          )}
          <bdi dir="ltr" className="block text-[0.86rem] font-normal text-dusk-ink">
            {store.owner.email}
          </bdi>
        </DetailRow>
      </dl>
    </AdminStorePanel>
  );
}

function DetailRow({
  label,
  children,
  align,
}: {
  label: string;
  children: ReactNode;
  align: "baseline" | "center";
}) {
  const self = align === "center" ? "self-center" : "self-baseline";

  return (
    <div className="contents">
      <dt className={cn("text-[0.88rem] font-semibold text-dusk-ink", self)}>{label}</dt>
      <dd className={cn("min-w-0 text-[0.95rem] text-night-ink wrap-anywhere", self)}>{children}</dd>
    </div>
  );
}
