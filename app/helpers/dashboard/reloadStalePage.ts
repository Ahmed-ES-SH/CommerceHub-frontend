import { skipLeaveWarning } from "@/app/helpers/global/skipLeaveWarning";
import { keepToastForNextPage } from "@/app/lib/global/toastAfterLoad";

/*
  The store this page shows was deleted and another one opened since. The page
  loads again to show that one, and `message` is said on it. What was typed
  here belongs to the old store, so there is no leave warning.
*/
export function reloadStalePage(message: string) {
  keepToastForNextPage(message);
  skipLeaveWarning();
  window.location.reload();
}
