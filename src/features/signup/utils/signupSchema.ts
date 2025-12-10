//* src/features/signup/utils/signupSchema.ts

import { z } from "zod";

export const signupSchema = z.object({
  fullname: z.string().nonempty("Name is required."),

  username: z.string().nonempty("Username is required."),

  email: z.string().nonempty("Email is required.").email("Email no válido"),

  password: z.string().superRefine((value, ctx) => {
    if (value.length < 8 || value.length > 100) {
      ctx.addIssue({
        code: "custom",
        message: "Your password must be between 8 and 100 characters",
      });
    }

    if (!/[A-Z]/.test(value)) {
      ctx.addIssue({
        code: "custom",
        message: "Your password must include an uppercase letter",
      });
    }

    if (!/[a-z]/.test(value)) {
      ctx.addIssue({
        code: "custom",
        message: "Your password must include a lowercase letter",
      });
    }

    if (!/\d/.test(value)) {
      ctx.addIssue({
        code: "custom",
        message: "Your password must include a number",
      });
    }

    if (!/[.@$!%*#?&><)(^-_]/.test(value)) {
      ctx.addIssue({
        code: "custom",
        message:
          "Your password must include one of these special characters: .@$!%*#?&><)(^-_",
      });
    }
  }),

  // password: z
  //   .string()
  //   .regex(/[A-Z]/, "Your password must include an uppercase letter")
  //   .regex(/[a-z]/, "Your password must include a lowercase letter")

  //   .regex(/\d/, "Your password must include a number")
  //   .regex(
  //     /[.@$!%*#?&><)(^-_]/,
  //     "Your password must include one of these special characters: .@$!%*#?&><)(^-_"
  //   )
  //   .min(8, "Your password must be between 8 and 100 characters")
  //   .max(100, "Your password must be between 8 and 100 characters"),
});

export type SignupSchema = z.infer<typeof signupSchema>;
