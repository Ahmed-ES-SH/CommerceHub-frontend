// Keys under auth.fields.errors in the translation files.
export type EmailError = "emailMissing" | "emailInvalid";
export type PasswordError = "passwordMissing";

export type CredentialErrors = { email?: EmailError; password?: PasswordError };

// Something@something.something, no spaces: enough to catch typos; the API
// has the final say (LoginRequest, format: email).
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): EmailError | undefined {
  const value = email.trim();
  if (!value) return "emailMissing";
  if (!EMAIL_SHAPE.test(value)) return "emailInvalid";
  return undefined;
}

export function validatePassword(password: string): PasswordError | undefined {
  return password ? undefined : "passwordMissing";
}

// Client-side checks for the sign-in form; an empty object means valid.
export function validateCredentials(email: string, password: string): CredentialErrors {
  const errors: CredentialErrors = {};
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);
  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;
  return errors;
}
