/*
  The message after a language change has to appear in the NEW language, on
  the page that opens next. The old page leaves a note in sessionStorage; the
  new page reads it once and shows it (build notes 17).
*/
const STORAGE_KEY = "commercehub.languageNotice.v1";

export type LanguageNotice =
  | "saved"
  | "accountBehind"
  /** The demo admin's account keeps its language. */
  | "demoReadOnly";

export function rememberLanguageNotice(notice: LanguageNotice): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, notice);
  } catch {
    // Private mode: the language still changes, only the message is lost.
  }
}

/** Reads the note and removes it, so a reload does not repeat the message. */
export function takeLanguageNotice(): LanguageNotice | null {
  try {
    const notice = sessionStorage.getItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    return notice === "saved" || notice === "accountBehind" || notice === "demoReadOnly" ? notice : null;
  } catch {
    // Storage is blocked: there is no note to show.
    return null;
  }
}
