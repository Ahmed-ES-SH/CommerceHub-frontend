import Link from "next/link";
import type { CSSProperties } from "react";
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
  className?: string;
  style?: CSSProperties;
};

/*
  A store's name in its own face (DESIGN.md, The Own Type Rule). Colour comes
  from the caller (text-store-on on its fill, text-store-tx on light grounds).
  The name is vendor text, so it sits in <bdi>. The element itself keeps the
  page direction, so start/end placement set by the caller still mirrors.
*/
export default function StoreName({ store, role, href, id, tabIndex, className, style }: StoreNameProps) {
  const props = {
    id,
    tabIndex,
    className,
    style: { ...storeNameStyle(store.theme.face, role), ...style },
  };
  if (href) {
    return (
      <Link href={href} {...props}>
        <bdi>{store.name}</bdi>
      </Link>
    );
  }
  return (
    <span {...props}>
      <bdi>{store.name}</bdi>
    </span>
  );
}
