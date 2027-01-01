import FooterDemoLink from "@/app/components/global/FooterDemoLink";
import FooterNav, { type FooterNavProps } from "@/app/components/global/FooterNav";
import FooterSign from "@/app/components/global/FooterSign";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { routes } from "@/app/lib/global/routes";
import { demoEnabled } from "@/app/lib/global/serverEnv";

/*
  DESIGN.md, Footer: the one footer of the public, auth and shopper pages. A
  Night Ink band with the hanging sign, the ways through the site and the
  demo disclosure.
*/
export default function SiteFooter({ locale, stores, hasFeatured }: FooterNavProps) {
  const { footer: t, header } = getTranslations(locale, "common");
  const demo = demoEnabled();

  return (
    <footer className="focus-on-dark border-t border-ink-rule bg-night-ink pb-10 text-[0.95rem] text-ink-haze print:hidden">
      <div className="site-wrap">
        <div className="grid gap-x-16 gap-y-11 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div>
            <FooterSign href={routes.home(locale)} label={header.home} />
            <p className="mt-5 max-w-[34ch]">{t.about}</p>
          </div>
          <FooterNav locale={locale} stores={stores} hasFeatured={hasFeatured} />
        </div>
        <div className="mt-11 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 border-t border-ink-rule pt-6 text-[0.9rem]">
          <p className="max-w-[80ch]">{demo ? t.demoDisclosure : t.disclosure}</p>
          {demo && (
            <FooterDemoLink
              locale={locale}
              className="inline-flex items-center text-ink-light underline underline-offset-4 hover:text-canvas-white pointer-coarse:min-h-11"
            >
              {t.demoAccounts}
            </FooterDemoLink>
          )}
        </div>
      </div>
    </footer>
  );
}
