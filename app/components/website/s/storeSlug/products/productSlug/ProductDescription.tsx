import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

type Props = { description: string; locale: Locale };

export default function ProductDescription({ description, locale }: Props) {
  const t = getTranslations(locale, "product");
  return (
    <section
      aria-labelledby="product-description-heading"
      className="flex flex-col gap-3 rounded-xl bg-canvas-white p-6"
    >
      <h2 id="product-description-heading" className="text-lg font-semibold">
        {t.description}
      </h2>
      <p className="max-w-3xl leading-relaxed"><bdi>{description}</bdi></p>
    </section>
  );
}
