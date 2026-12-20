// Something@something.something, no spaces. No dot may open, close or repeat on
// either side, and no hyphen may open or close a part of the domain. The API
// refuses those too, and has the final say (format: email). Pass trimmed text.
const EMAIL_SHAPE =
  /^[^\s@.]+(?:\.[^\s@.]+)*@(?!-)[^\s@.]*[^\s@.-](?:\.(?!-)[^\s@.]*[^\s@.-])+$/;

export function isEmailShaped(email: string): boolean {
  return EMAIL_SHAPE.test(email);
}
