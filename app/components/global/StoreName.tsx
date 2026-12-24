import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { storeNameStyle, type StoreTypeRole } from "@/app/lib/global/storeFaces";
import type { StoreRef } from "@/app/lib/global/catalogTypes";

type StoreNameProps = {
  store: StoreRef;
  /** Where the name appears; sets its size (DESIGN.md, Store faces). */
  role: StoreTypeRole;
  /** Renders a link to this address instead of plain text. */
  href?: string;
  id?: string;
  tabIndex?: number;
  /** Shown before the name, e.g. the store's category icon. */
  before?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Keeps the name on one line, cut at its own end with an ellipsis, in its own direction. */
  oneLine?: boolean;
};

/*
  A store's name in its own face (DESIGN.md, The Own Type Rule). Colour comes
  from the caller (text-store-on on its fill, text-store-tx on light grounds).
  The name is vendor text, so it sits in <bdi>. The element itself keeps the
  page direction, so start/end placement set by the caller still mirrors.
*/
export default function StoreName({ store, role, href, id, tabIndex, before, className, style, oneLine }: StoreNameProps) {
  const props = {
    id,
    tabIndex,
    className,
    style: { ...storeNameStyle(store.theme.face, role), ...style },
  };
  // The <bdi> has the name's direction, so the cut has to be on it.
  const name = <bdi className={oneLine ? "block truncate print:whitespace-normal" : undefined}>{store.name}</bdi>;
  if (href) {
    return (
      <Link href={href} {...props}>
        {before}
        {name}
      </Link>
    );
  }
  return (
    <span {...props}>
      {before}
      {name}
    </span>
  );
}
