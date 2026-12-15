"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** The frame starts blank; the page's own look arrives from its stylesheets. */
const EMPTY_PAGE = "<!DOCTYPE html><html><head></head><body></body></html>";

/** The page's styles, live and late: Next.js adds and removes them as it loads. */
const STYLE_SELECTOR = 'style, link[rel="stylesheet"]';

/**
 * What the preview must scroll to, and a counter so asking twice for the same
 * section still scrolls (a plain id would not change).
 */
export type PreviewScroll = { id: string; at: number };

/*
  The preview renders into an iframe of the same page (build notes 19). The
  storefront's sections use viewport breakpoints, so they only look right at
  the viewport's own width; an iframe gives them that width and the React
  tree stays whole, so no second route and no postMessage is needed.
  The frame is `width` pixels wide and scaled down, never up, to the room it
  has; it scrolls inside itself.
*/
export default function LandingPagePreviewFrame({
  width,
  title,
  scrollTo,
  children,
}: {
  /** 1280 for the desktop look, 360 for the phone. */
  width: number;
  /** The iframe's name for a screen reader. */
  title: string;
  scrollTo: PreviewScroll | null;
  children: ReactNode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [doc, setDoc] = useState<Document | null>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);

  // Give the frame the page's language, direction and styles; without them
  // the sections' classes do nothing.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const copied = new Set<Node>();
    let observer: MutationObserver | null = null;

    function copyLook() {
      const inner = frameRef.current?.contentDocument;
      if (!inner) return;
      const root = document.documentElement;
      inner.documentElement.lang = root.lang;
      inner.documentElement.dir = root.dir;
      inner.documentElement.className = root.className;
      for (const style of document.head.querySelectorAll(STYLE_SELECTOR)) {
        if (copied.has(style)) continue;
        copied.add(style);
        inner.head.appendChild(style.cloneNode(true));
      }
      inner.body.className = "bg-pavement font-sans text-night-ink antialiased";
    }

    function attach() {
      const inner = frameRef.current?.contentDocument;
      if (!inner) return;
      // Every document starts over: a style copied into an earlier one is not here.
      copied.clear();
      inner.head.replaceChildren();
      copyLook();
      setDoc(inner);
      observer?.disconnect();
      observer = new MutationObserver(copyLook);
      observer.observe(document.head, { childList: true, subtree: true });
    }

    frame.addEventListener("load", attach);
    // The frame may have finished before React attached the listener. A new
    // frame first holds a blank page that also counts as complete; that one is
    // thrown away when the real page loads, so only the address tells them apart.
    const ready = frame.contentDocument;
    if (ready?.readyState === "complete" && ready.URL === "about:srcdoc") attach();
    return () => {
      frame.removeEventListener("load", attach);
      observer?.disconnect();
    };
  }, []);

  // The frame keeps its own width; the room around it decides the scale. The
  // observer runs again when the panel is shown after it was hidden.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const measure = () => {
      const next = Math.min(1, host.clientWidth / width) || 1;
      setScale(next);
      setHeight(host.clientHeight / next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    return () => observer.disconnect();
  }, [width]);

  // Scroll the frame's own window: scrollIntoView would also move the dashboard.
  // A hidden frame cannot scroll, so a phone catches up when the preview opens.
  const shown = height > 0;
  useEffect(() => {
    if (!doc || !scrollTo || !shown) return;
    const target = doc.getElementById(`preview-${scrollTo.id}`);
    const innerWindow = doc.defaultView;
    if (!target || !innerWindow) return;
    const calm = innerWindow.matchMedia("(prefers-reduced-motion: reduce)").matches;
    innerWindow.scrollTo({
      top: Math.max(0, target.offsetTop - 8),
      behavior: calm ? "auto" : "smooth",
    });
  }, [doc, scrollTo, shown]);

  return (
    <div
      ref={hostRef}
      className="relative h-full w-full overflow-hidden rounded-xl border border-kerb-line bg-pavement"
    >
      <div style={{ width: width * scale, height: height * scale }} className="mx-auto">
        <iframe
          ref={frameRef}
          title={title}
          srcDoc={EMPTY_PAGE}
          tabIndex={-1}
          className="block origin-top-left border-0 rtl:origin-top-right"
          style={{ width, height, transform: `scale(${scale})` }}
        />
      </div>
      {doc && createPortal(children, doc.body)}
    </div>
  );
}
