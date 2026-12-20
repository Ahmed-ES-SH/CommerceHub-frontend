/*
  The request header in which proxy.ts tells the page its own address, so a
  guard can send the visitor back to it after signing in. A layout and a
  server component have no other way to know it. It is a return address only,
  never a proof of anything.
*/
export const PAGE_PATH_HEADER = "x-ch-page-path";
