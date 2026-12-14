/** "Mateo Reyes" → "Mateo", for the friendly sentences about one person. */
export function firstName(fullName: string): string {
  return fullName.trim().split(/\s+/)[0];
}
