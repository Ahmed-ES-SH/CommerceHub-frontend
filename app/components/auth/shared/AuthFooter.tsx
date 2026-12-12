import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

// The Night Ink footer line with the demo disclosure (DESIGN.md, Navigation;
// Voice and Content, honesty labels). Auth pages carry no footer links.
export default function AuthFooter({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "common").footer;

  return (
    <footer className="border-t border-ink-rule bg-night-ink py-6 text-[0.9rem] text-ink-haze">
      <p className="site-wrap m-0">{t.disclosure}</p>
    </footer>
  );
}
