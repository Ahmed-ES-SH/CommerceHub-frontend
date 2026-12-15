import { localePrefix } from "@/app/helpers/global/localizeHref";

/** The path of a whole address on our own site, or null for anything else. */
function pathOnSite(link: string, siteHost: string): string | null {
  if (!/^https?:\/\//i.test(link)) return null;
  try {
    const url = new URL(link);
    return url.host === siteHost ? `${url.pathname}${url.search}${url.hash}` : null;
  } catch {
    // Not an address at all; URL.canParse would say so, but Safari 16 lacks it.
    return null;
  }
}

/*
  A pasted CommerceHub link loses the site's address and its language (build
  notes 19), because the page adds the shopper's own language when it opens:
  "https://<our site>/ar/s/x" becomes "/s/x". Another website stays as typed,
  so the seller sees what was refused.
*/
export function cleanButtonLink(value: string, siteHost: string): string {
  const link = value.trim();
  const path = pathOnSite(link, siteHost) ?? link;
  if (!localePrefix.test(path)) return path;
  const rest = path.replace(localePrefix, "");
  return rest.startsWith("/") ? rest : `/${rest}`;
}
