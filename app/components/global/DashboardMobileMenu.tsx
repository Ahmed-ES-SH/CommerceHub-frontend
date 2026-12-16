"use client";

import { Menu, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useState, type MouseEvent, type ReactNode } from "react";
import DashboardNavList from "@/app/components/global/DashboardNavList";
import type { DashboardFrameLabels, DashboardNavItem } from "@/app/components/global/DashboardFrame";

/*
  The menu of the dashboard on small screens: the same rows as the side
  navigation, in a panel from the start side. Radix keeps the focus inside
  the panel while it is open, closes it on Escape, gives the focus back to
  the button and stops the page behind from scrolling.
*/
export default function DashboardMobileMenu({
  items,
  labels,
  extra,
  count,
  countLabel,
}: {
  /** The rows of the navigation, in order. */
  items: DashboardNavItem[];
  /** The frame's words. */
  labels: DashboardFrameLabels;
  /** What the panel holds under the rows. */
  extra?: ReactNode;
  count?: number;
  countLabel?: string;
}) {
  const [open, setOpen] = useState(false);

  // A row that opens a page closes the panel, so the page is not left behind
  // it. The pages of this app keep the frame, so the panel would stay.
  function closeOnLink(event: MouseEvent<HTMLElement>) {
    const target = event.target;
    if (target instanceof Element && target.closest("a")) setOpen(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={count && count > 0 ? countLabel : labels.menu}
          className="relative inline-flex size-11 flex-none items-center justify-center rounded-full transition-colors duration-150 hover:bg-pavement lg:hidden"
        >
          <Menu className="size-6" aria-hidden="true" focusable="false" />
          {count !== undefined && count > 0 && (
            <span
              aria-hidden="true"
              className="tnum absolute end-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-marigold px-1 text-[0.68rem] font-bold text-night-ink"
            >
              {count > 99 ? "99+" : count}
            </span>
          )}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-night-ink/40" />
        <Dialog.Content
          onClick={closeOnLink}
          // The title and the named <nav> say it all; a description would repeat them.
          aria-describedby={undefined}
          className="focus-on-dark fixed inset-y-0 start-0 z-50 flex w-[min(20rem,88vw)] flex-col gap-5 overflow-y-auto bg-night-ink p-4 text-ink-light"
        >
          <div className="flex items-center justify-between gap-3">
            <Dialog.Title className="font-heading text-[1.15rem] font-bold text-canvas-white">
              {labels.menu}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label={labels.close}
                className="inline-flex size-11 flex-none items-center justify-center rounded-full text-canvas-white transition-colors duration-150 hover:bg-ink-raised"
              >
                <X className="size-6" aria-hidden="true" focusable="false" />
              </button>
            </Dialog.Close>
          </div>
          <DashboardNavList items={items} label={labels.nav} />
          {extra}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
