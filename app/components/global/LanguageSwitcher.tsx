"use client";

import { Suspense } from "react";
import LanguageLinks from "@/app/components/global/LanguageLinks";
import PathnameReader from "@/app/components/global/PathnameReader";

/*
  EN / عربي: the same page in the other language. Until the page's path is
  known, the links look the same and open the home page.
*/
export default function LanguageSwitcher() {
  return (
    <Suspense fallback={<LanguageLinks pathname="" />}>
      <PathnameReader>{(pathname) => <LanguageLinks pathname={pathname} />}</PathnameReader>
    </Suspense>
  );
}
