"use client";

import Image from "next/image";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The street image panel (DESIGN.md, The Street): the painted shopfronts
  fill the start column as a decorative backdrop, anchored to the image's
  bottom-left so the shopfronts stay in view at every crop. The image holds
  painted English signs, so it is never mirrored; only the column order
  follows the page direction.

  The hero heading and lede sit in the light sky area under the awning, in
  Night Ink for contrast, without a scrim so the shop signs stay visible;
  below 1080px they sit on pavement under the banner.
*/
export default function LoginIllustration() {
  const t = useTranslation("auth.login");

  return (
    <div className="relative flex flex-col bg-pavement">
      <div className="relative h-[220px] w-full overflow-hidden lg:absolute lg:inset-0 lg:h-full">
        <Image
          src="/auth/auth-bg.png"
          alt=""
          fill
          preload
          sizes="(min-width: 1080px) 55vw, 100vw"
          className="object-cover object-left-bottom"
        />
      </div>
      {/* From 1080px the text starts under the painted awning and stays in the sky, above the shop signs. */}
      <div className="relative p-6 sm:p-8 lg:px-10 lg:pt-26">
        <h1 className="max-w-[16ch] text-headline text-night-ink">{t.heroTitle}</h1>
        <p className="mt-3 max-w-[52ch] text-night-ink lg:text-[0.95rem]">{t.heroLede}</p>
      </div>
    </div>
  );
}
