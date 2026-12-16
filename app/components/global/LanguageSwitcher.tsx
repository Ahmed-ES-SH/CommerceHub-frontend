"use client";

import { Suspense } from "react";
import LanguageLinks from "@/app/components/global/LanguageLinks";
import PathnameReader from "@/app/components/global/PathnameReader";
import SearchParamsReader from "@/app/components/global/SearchParamsReader";

/*
  EN / عربي: the same page in the other language. The path and the query wait
  apart: a page prepared at build time knows its path, so its links already
  lead to the same page while only the query is missing. Where the path has
  to wait too, the links look the same but lead nowhere until it is known.
*/
export default function LanguageSwitcher() {
  return (
    <Suspense fallback={<LanguageLinks pathname={null} />}>
      <PathnameReader>
        {(pathname) => (
          <Suspense fallback={<LanguageLinks pathname={pathname} />}>
            <SearchParamsReader>{(query) => <LanguageLinks pathname={pathname} query={query} />}</SearchParamsReader>
          </Suspense>
        )}
      </PathnameReader>
    </Suspense>
  );
}
