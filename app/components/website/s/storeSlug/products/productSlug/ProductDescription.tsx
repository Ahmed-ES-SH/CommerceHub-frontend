import Image from "next/image";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { ImageResource } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = { description: string; image: ImageResource | null; locale: Locale };

export default function ProductDescription({ description, image, locale }: Props) {
  const t = getTranslations(locale, "product");
  return (
    <section
      aria-labelledby="product-description-heading"
      className="flex flex-col gap-6 rounded-t-xl bg-canvas-white p-6 sm:flex-row sm:items-center sm:p-8"
    >
      <div className="flex-1">
        <h2 id="product-description-heading" className="text-headline font-bold">
          {t.description}
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed" dir="auto"><bdi>{description}</bdi></p>
      </div>
      {image && (
        <Image
          src={image.url}
          alt={image.alt_text}
          width={512}
          height={512}
          sizes="(max-width: 640px) 100vw, 208px"
          className="hidden aspect-square w-full shrink-0 rounded-xl object-cover sm:block sm:w-52"
        />
      )}
    </section>
  );
}
