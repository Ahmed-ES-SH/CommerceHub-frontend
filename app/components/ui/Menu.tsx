"use client";

import Link from "next/link";
import { DropdownMenu } from "radix-ui";
import { Fragment, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

/** One row of the menu. */
export type MenuRow = {
  /** The row's key. */
  id: string;
  /** The row's word. */
  label: ReactNode;
  /** An icon at the start of the row. */
  icon?: ReactNode;
  /** A second line under the word: a store's name, or a message. */
  hint?: ReactNode;
  /** The address; a row without one does something when it is chosen. */
  href?: string;
  /** What the row does when it is chosen; a prevented event keeps the menu open. */
  onSelect?: (event: Event) => void;
  /** The row of the page that is open. */
  current?: boolean;
  /** The row cannot be chosen right now. */
  disabled?: boolean;
  /** A button row that does nothing, but keeps the focus so that its hint, the reason, is read. */
  unavailable?: boolean;
  /** A hairline above the row. */
  divider?: boolean;
  /** The row's own classes. */
  className?: string;
};

type MenuProps = {
  /** The trigger's name for screen readers. */
  label: string;
  /** The menu's name for screen readers. */
  menuLabel: string;
  /** The trigger's content: the icon, the word and the chevron. */
  trigger: ReactNode;
  /** The classes of the trigger button. */
  triggerClassName: string;
  /** The block at the top of the menu: who is signed in. */
  header?: ReactNode;
  /** The rows, in order. */
  rows: MenuRow[];
  /** A message at the foot of the menu; it is announced when it changes. */
  alert?: ReactNode;
  /** The menu is open; leave it out to let the menu keep its own state. */
  open?: boolean;
  /** The menu opened or closed. */
  onOpenChange?: (open: boolean) => void;
  /** The reading direction; the menu opens on the same side as the trigger. */
  dir: "ltr" | "rtl";
};

/** Keeps the menu open, with the reason in view. */
const stayOpen = (event: Event) => event.preventDefault();

const rowClass =
  "relative flex min-h-14 cursor-pointer items-center gap-3.5 px-5 py-2 text-night-ink no-underline transition-colors duration-150 data-[highlighted]:bg-pavement data-[disabled]:pointer-events-none data-[disabled]:opacity-50";

/** The icon, the word and the second line of a row. */
function rowContent(row: MenuRow): ReactNode {
  return (
    <>
      {row.icon && (
        <span className="flex size-6 flex-none items-center justify-center" aria-hidden="true">
          {row.icon}
        </span>
      )}
      <span className="flex flex-col gap-0.5">
        <span className="text-[1rem] font-bold leading-tight">{row.label}</span>
        {row.hint && <span className="text-[0.9rem] leading-tight text-dusk-ink">{row.hint}</span>}
      </span>
      {row.current && (
        <span aria-hidden="true" className="absolute inset-y-0 start-0 w-1 bg-night-ink" />
      )}
    </>
  );
}

/** The rows of the menu: each one a link or a button. */
function menuRows(rows: MenuRow[]): ReactNode {
  return rows.map((row) => (
    <Fragment key={row.id}>
      {row.divider && <DropdownMenu.Separator className="h-px bg-kerb-line" />}
      <DropdownMenu.Item
        asChild
        disabled={row.disabled}
        onSelect={row.unavailable ? stayOpen : row.onSelect}
      >
        {row.href ? (
          <Link href={row.href} className={cn(rowClass, row.className)}>
            {rowContent(row)}
          </Link>
        ) : (
          <button
            type="button"
            aria-disabled={row.unavailable}
            className={cn(rowClass, "aria-disabled:cursor-not-allowed aria-disabled:text-dusk-ink", row.className)}
          >
            {rowContent(row)}
          </button>
        )}
      </DropdownMenu.Item>
    </Fragment>
  ));
}

/** Where the walk over the rows starts when no row holds the focus. */
function startRow(current: number, step: number): number {
  if (current >= 0) return current;
  // With no row focused, Tab starts at the first one and Shift+Tab at the last.
  return step > 0 ? -1 : 0;
}

/*
  The menu (research R10): radix-ui wrapped once, with the site's look. Radix's
  trigger opens it, closes it and takes the focus back; floating-ui shifts the
  panel back on screen when it would leave the page. Tab walks the rows.
*/
export default function Menu({
  label,
  menuLabel,
  trigger,
  triggerClassName,
  header,
  rows,
  alert,
  open,
  onOpenChange,
  dir,
}: MenuProps) {
  function walkRows(event: KeyboardEvent<HTMLDivElement>) {
    // Radix keeps the focus on one row and leaves Tab to the arrow keys, so
    // the rows are stepped here.
    if (event.key !== "Tab") return;
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]:not([data-disabled])'),
    );
    if (items.length === 0) return;
    const current = items.indexOf(document.activeElement as HTMLElement);
    const step = event.shiftKey ? -1 : 1;
    const next = (startRow(current, step) + step + items.length) % items.length;
    items[next].focus();
    event.preventDefault();
  }

  return (
    <DropdownMenu.Root open={open} onOpenChange={onOpenChange} dir={dir}>
      <DropdownMenu.Trigger asChild>
        <button type="button" aria-label={label} className={triggerClassName}>
          {trigger}
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        {/*
          The 10px offset puts the panel's top edge at the bottom of a 64px
          bar, where the 44px trigger sits in the middle. Phones need that: the
          panel fills the width there. On wider screens it floats.
        */}
        <DropdownMenu.Content
          align="end"
          sideOffset={10}
          collisionPadding={0}
          onKeyDown={walkRows}
          aria-label={menuLabel}
          aria-labelledby={undefined}
          className="z-50 flex max-h-[calc(100dvh-4rem)] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border-2 border-night-ink bg-canvas-white text-night-ink shadow-awning-lift max-sm:w-screen max-sm:max-w-none max-sm:rounded-none max-sm:border-x-0 max-sm:shadow-none"
        >
          <div className="flex-none">{header}</div>
          <div className="flex min-h-0 flex-auto flex-col overflow-y-auto py-1">
            {menuRows(rows)}
          </div>
          <p
            role="alert"
            className="flex-none border-t border-kerb-line px-5 py-3 text-[0.9rem] leading-snug text-error-brick empty:h-0 empty:overflow-hidden empty:border-0 empty:py-0"
          >
            {alert}
          </p>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
