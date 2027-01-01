import "server-only";

/*
  The settings that only the server reads (.env.example). They are read when a
  request needs them, never when the module loads, so a missing one leaves the
  public pages working and names itself in the server log.
*/

type ServerVariable = "API_INTERNAL_URL" | "APP_ORIGIN" | "BFF_SHARED_SECRET" | "REVALIDATE_SECRET";

/** A deployment mistake: a variable is missing or cannot be used. */
export class ServerConfigError extends Error {
  override name = "ServerConfigError";
}

const LOCAL_HOSTS = ["localhost", "127.0.0.1", "[::1]"];

function readVariable(name: ServerVariable): string {
  const value = process.env[name]?.trim();
  if (!value) throw new ServerConfigError(`${name} is not set (see .env.example)`);
  return value;
}

function readOrigin(name: ServerVariable): string {
  const value = readVariable(name);
  if (!URL.canParse(value)) throw new ServerConfigError(`${name} is not a valid address`);

  const url = new URL(value);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new ServerConfigError(`${name} must start with https:// or http://`);
  }
  if (url.pathname !== "/" || url.search || url.hash) {
    throw new ServerConfigError(`${name} must be an origin without a path, such as https://example.com`);
  }
  // Passwords and tokens travel to this address.
  const mayUseHttp = process.env.NODE_ENV !== "production" || LOCAL_HOSTS.includes(url.hostname);
  if (url.protocol === "http:" && !mayUseHttp) {
    throw new ServerConfigError(`${name} must use https in production`);
  }
  return url.origin;
}

/** Where Laravel answers, without "/api". */
export function apiOrigin(): string {
  return readOrigin("API_INTERNAL_URL");
}

/** The site's own public origin: the only one that may send a POST to /bff. */
export function appOrigin(): string {
  return readOrigin("APP_ORIGIN");
}

/** Proves to Laravel that a request comes from this server. */
export function bffSharedSecret(): string {
  return readVariable("BFF_SHARED_SECRET");
}

/** What Laravel shows when it asks for fresh public pages (POST /api/revalidate). */
export function revalidateSecret(): string {
  return readVariable("REVALIDATE_SECRET");
}

/*
  Whether the site offers the shared demo logins. The API has the same switch.
  A value that can't be read is off and named in the log: the footer asks, so it
  must not stop a public page.
*/
export function demoEnabled(): boolean {
  const value = process.env.DEMO_ENABLED?.trim();
  if (!value) return process.env.NODE_ENV !== "production";
  if (value !== "true" && value !== "false") {
    console.error("[env] DEMO_ENABLED must be true or false, so the demo is off (see .env.example)");
  }
  return value === "true";
}
