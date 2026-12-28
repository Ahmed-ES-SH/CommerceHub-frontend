"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ConfirmDialog from "@/app/components/global/ConfirmDialog";
import { isLeavingOnPurpose } from "@/app/helpers/global/skipLeaveWarning";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type UnsavedChangesCopy = {
  title?: string;
  description?: string;
};

export default function useUnsavedChanges(dirty: boolean, copyOverrides?: UnsavedChangesCopy) {
  const router = useRouter();
  const copy = useTranslation("common.unsaved");
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  useEffect(() => {
    if (!dirty) return;

    const warnBeforeUnload = (event: BeforeUnloadEvent) => {
      if (isLeavingOnPurpose()) return;
      event.preventDefault();
      event.returnValue = "";
    };

    const confirmLinkNavigation = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download")) return;
      if (link.target.toLowerCase() === "_blank") return;

      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname && destination.search === window.location.search) return;

      event.preventDefault();
      setPendingHref(`${destination.pathname}${destination.search}${destination.hash}`);
    };

    // Browser Back and address-bar navigation do not produce link clicks and cannot be intercepted here.
    window.addEventListener("beforeunload", warnBeforeUnload);
    document.addEventListener("click", confirmLinkNavigation, true);
    return () => {
      window.removeEventListener("beforeunload", warnBeforeUnload);
      document.removeEventListener("click", confirmLinkNavigation, true);
    };
  }, [dirty]);

  const continueNavigation = () => {
    if (!pendingHref) return;
    const destination = pendingHref;
    setPendingHref(null);
    router.push(destination);
  };

  const closeDialog = (open: boolean) => {
    if (!open) setPendingHref(null);
  };

  const requestLeave = (href: string) => {
    if (!dirty) {
      router.push(href);
      return;
    }
    setPendingHref(href);
  };

  const dialog = (
    <ConfirmDialog
      open={pendingHref !== null}
      onOpenChange={closeDialog}
      title={copyOverrides?.title ?? copy.title}
      description={copyOverrides?.description ?? copy.description}
      confirmLabel={copy.confirm}
      cancelLabel={copy.cancel}
      closeLabel={copy.close}
      onConfirm={continueNavigation}
    />
  );

  return { dialog, requestLeave };
}
