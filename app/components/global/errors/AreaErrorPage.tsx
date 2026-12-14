"use client";

import GeneralErrorPage from "@/app/components/global/errors/GeneralErrorPage";
import ErrorStreet from "@/app/components/website/shared/ErrorStreet";
import { getErrorStreet } from "@/app/helpers/global/getErrorStreet";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type AreaErrorPageProps = {
  error: unknown;
  retry: () => void;
};

/*
  Shared error boundary body for areas that sit inside SiteChrome (website and
  shopper dashboard): supplies the fixed closed-front street and passes retry
  to GeneralErrorPage (research R9).
*/
export default function AreaErrorPage({ error, retry }: AreaErrorPageProps) {
  const t = useTranslation("errorPages");

  return (
    <GeneralErrorPage
      error={error}
      retry={retry}
      street={<ErrorStreet stores={getErrorStreet()} empty="closed" emptyLabel={t.error.emptyLabel} />}
    />
  );
}
