// Fills {name} placeholders in a translation string.
// formatMessage("Visit {store}", { store: "Copper Kettle" }) → "Visit Copper Kettle"
export function formatMessage(
  template: string,
  values: Record<string, string | number> = {},
): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) =>
    key in values ? String(values[key]) : whole,
  );
}
