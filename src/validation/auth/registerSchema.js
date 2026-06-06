import { z } from "zod";

export const registerSchema = z
  .object({
    userName: z.string().min(3, "Username must be at least 3 characters"),

    email: z.string().email("Invalid email"),

    password: z
      .string()
      .min(8, "Minimum 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
        "Must contain uppercase, lowercase, number & special character",
      ),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
