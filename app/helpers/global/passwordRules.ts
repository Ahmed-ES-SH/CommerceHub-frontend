/*
  The rule for a NEW password (data model, Account): at least eight
  characters, nothing else. Setting a new password and opening an account
  both use it, so the two pages cannot drift apart.
*/

/** The shortest a new password may be. */
export const NEW_PASSWORD_MIN_LENGTH = 8;

/** What is wrong with a new password right now, if anything. */
export type NewPasswordProblem = { kind: "empty" } | { kind: "tooShort"; count: number };

/** Counts characters as the API does: an emoji is one, although its `length` is two. */
export function passwordLength(password: string): number {
  return [...password].length;
}

export function checkNewPassword(password: string): NewPasswordProblem | undefined {
  if (!password) return { kind: "empty" };
  const count = passwordLength(password);
  if (count < NEW_PASSWORD_MIN_LENGTH) return { kind: "tooShort", count };
  return undefined;
}
