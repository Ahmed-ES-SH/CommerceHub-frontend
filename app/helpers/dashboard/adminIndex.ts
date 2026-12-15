import type { AdminAddress, AdminFailedPart, AdminScenario } from "@/app/lib/dashboard/adminTypes";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { ADMIN_MOCK_SCENARIOS } from "@/app/lib/dashboard/adminConstants";

export function addressText(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" ? value : undefined;
}

/** `failedPart` is the sample state in which only this read fails. */
export async function adminReadScenario(
  address: AdminAddress,
  failedPart?: AdminFailedPart,
): Promise<AdminScenario> {
  const requested = getMockScenario(address);
  if (requested === "failed" || requested === failedPart) throw new Error("Admin sample data failed to load.");
  if (requested === "loading") await new Promise((resolve) => setTimeout(resolve, 1500));
  return ADMIN_MOCK_SCENARIOS.find((scenario) => scenario === requested) ?? "normal";
}

export function adminPageNumber(requested: string | string[] | undefined): number {
  const pageText = addressText(requested);
  if (!pageText || !/^\d+$/.test(pageText)) return 1;
  const page = Number(pageText);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

export function matchingText(haystack: string, requested: string | string[] | undefined): boolean {
  const term = addressText(requested)?.trim().toLocaleLowerCase();
  return !term || haystack.toLocaleLowerCase().includes(term);
}
