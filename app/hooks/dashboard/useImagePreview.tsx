"use client";

import { useMemo, useState, useSyncExternalStore } from "react";

/*
  The address of a picked image file, for a preview in this browser. The
  browser keeps the file in memory for as long as the address stands, so it is
  freed when another file takes its place and when the page is left. Next.js
  keeps the state of a page it leaves (cacheComponents), so the file is kept
  and gets a new address when Back shows the page again.
*/
export default function useImagePreview() {
  const [file, setFile] = useState<File | null>(null);
  const source = useMemo(() => objectUrlSource(file), [file]);
  const url = useSyncExternalStore(source.subscribe, source.getUrl, noUrl);

  return { url, showFile: setFile };
}

/** The server has no picked file. */
function noUrl(): null {
  return null;
}

/** A file's address, which stands only while a page on screen uses it. */
function objectUrlSource(file: File | null) {
  let url: string | null = null;

  function subscribe(onChange: () => void): () => void {
    if (!file) return () => {};
    const address = URL.createObjectURL(file);
    url = address;
    onChange();
    return () => {
      URL.revokeObjectURL(address);
      url = null;
    };
  }

  return { subscribe, getUrl: () => url };
}
