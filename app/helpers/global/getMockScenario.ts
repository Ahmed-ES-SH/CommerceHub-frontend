type MockScenarioParams = Record<string, string | string[] | undefined> | URLSearchParams;

/** Read the screen-state switch in development; production always gets normal data. */
export function getMockScenario(searchParams: MockScenarioParams): string {
  if (process.env.NODE_ENV === "production") return "normal";
  const scenario =
    searchParams instanceof URLSearchParams ? searchParams.get("mock") : searchParams.mock;
  return typeof scenario === "string" && scenario.trim() ? scenario : "normal";
}
