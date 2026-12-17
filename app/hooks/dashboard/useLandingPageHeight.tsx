"use client";

import { useEffect, type RefObject } from "react";

/** 28rem, the least the panes ever hold (build notes 19). */
const MIN_PANE_HEIGHT_REM = 28;

const WIDE_QUERY = "(min-width: 1280px)";

function rootFontSize(): number {
  return parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
}

/*
  From xl the builder's panes keep the window's remaining height and scroll
  inside, whatever section is open. The dashboard frame only gives the page a
  minimum height, so the builder measures where its grid starts and sets the
  height itself. A banner above and a short window may make the page scroll by
  the 28rem minimum, no more.
*/
export function useLandingPageHeight(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const current = ref.current;
    if (!current) return;
    const grid: HTMLElement = current;
    const wide = window.matchMedia(WIDE_QUERY);
    const main = grid.closest("main");

    function fit() {
      if (!wide.matches) {
        if (grid.style.height) grid.style.height = "";
        return;
      }
      const top = grid.getBoundingClientRect().top + window.scrollY;
      const padBottom = main ? parseFloat(getComputedStyle(main).paddingBottom) || 0 : 0;
      const minHeight = MIN_PANE_HEIGHT_REM * rootFontSize();
      const next = `${Math.max(minHeight, window.innerHeight - top - padBottom)}px`;
      if (grid.style.height !== next) grid.style.height = next;
    }

    fit();
    wide.addEventListener("change", fit);
    window.addEventListener("resize", fit);
    const observer = new ResizeObserver(fit);
    if (main) observer.observe(main);
    return () => {
      wide.removeEventListener("change", fit);
      window.removeEventListener("resize", fit);
      observer.disconnect();
      grid.style.height = "";
    };
  }, [ref]);
}
