import { z } from "zod";
import { isEmailShaped } from "@/app/helpers/global/isEmailShaped";
import { checkNewPassword } from "@/app/helpers/global/passwordRules";

/** Build notes 17: a name up to 120 characters, an address up to 255. */
export const ACCOUNT_NAME_MAX = 120;
export const ACCOUNT_EMAIL_MAX = 255;

export type AccountDetailsMessages = {
  nameRequired: string;
  nameTooLong: string;
  emailInvalid: string;
  emailTooLong: string;
};

export function createAccountDetailsSchema(messages: AccountDetailsMessages) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(1, { error: messages.nameRequired })
      .max(ACCOUNT_NAME_MAX, { error: messages.nameTooLong }),
    email: z
      .string()
      .trim()
      .max(ACCOUNT_EMAIL_MAX, { error: messages.emailTooLong })
      .refine(isEmailShaped, { error: messages.emailInvalid }),
  });
}

export type AccountDetailsValues = z.infer<ReturnType<typeof createAccountDetailsSchema>>;

export type AccountPasswordMessages = {
  currentMissing: string;
  newMissing: string;
  newShort: string;
  same: string;
};

export function createAccountPasswordSchema(messages: AccountPasswordMessages) {
  return z
    .object({
      current_password: z.string().min(1, { error: messages.currentMissing }),
      new_password: z.string(),
    })
    .superRefine((values, context) => {
      const problem = checkNewPassword(values.new_password);
      if (problem) {
        context.addIssue({
          code: "custom",
          path: ["new_password"],
          message: problem.kind === "empty" ? messages.newMissing : messages.newShort,
        });
        return;
      }
      if (values.current_password && values.new_password === values.current_password) {
        context.addIssue({ code: "custom", path: ["new_password"], message: messages.same });
      }
    });
}

export type AccountPasswordValues = z.infer<ReturnType<typeof createAccountPasswordSchema>>;
