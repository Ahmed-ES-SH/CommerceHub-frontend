/** The API refuses a longer note (POST /admin/alerts/{id}/resolve). */
const ADMIN_ALERT_NOTE_MAX = 1000;

export function adminAlertNoteTooLong(note: string): boolean {
  return note.trim().length > ADMIN_ALERT_NOTE_MAX;
}
