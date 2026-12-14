"use client";

import { useEffect, useRef, useState } from "react";

/*
  Moves the focus after the page has changed, because the target may not
  exist yet, be disabled, or stand behind an open dialog when the move is
  asked for. Each request is served once, also when the page is shown again
  after a visit to another one. `moveFocus` must keep its identity.
*/
export function useFocusRequest<Target>(moveFocus: (target: Target) => void): (target: Target) => void {
  const [request, setRequest] = useState<{ target: Target } | null>(null);
  const served = useRef(request);

  useEffect(() => {
    if (!request || served.current === request) return;
    served.current = request;
    moveFocus(request.target);
  }, [request, moveFocus]);

  return (target) => setRequest({ target });
}
