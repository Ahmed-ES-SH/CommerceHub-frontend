// Something@something.something, no spaces: enough to catch typos; the API
// has the final say (format: email). Pass trimmed text.
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEmailShaped(email: string): boolean {
  return EMAIL_SHAPE.test(email);
}
