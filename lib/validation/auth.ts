import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const customerSignupSchema = z
  .object({
    full_name: z.string().trim().min(2, "Name must be at least 2 characters"),
    email: z.string().trim().email("Please enter a valid email address"),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+\s-]{10,15}$/, "Please enter a valid 10-digit phone number")
      .optional()
      .or(z.literal("")),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirm_password: z.string().min(6, "Confirm password is required"),
    terms: z.literal(true, {
      errorMap: () => ({ message: "You must accept the terms of service" }),
    }),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });

export type CustomerSignupInput = z.infer<typeof customerSignupSchema>;

export const vendorSignupSchema = z
  .object({
    business_name: z.string().trim().min(2, "Business name is required"),
    registration_no: z
      .string()
      .trim()
      .min(3, "Valid GST / Business Registration number is required"),
    business_type: z.enum(
      [
        "repair_shop",
        "component_reseller",
        "electronics_refurbisher",
        "authorized_service_center",
        "other",
      ],
      { required_error: "Please select your primary business type" }
    ),
    full_name: z.string().trim().min(2, "Contact person name is required"),
    email: z.string().trim().email("Please enter a valid business email"),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+\s-]{10,15}$/, "Please enter a valid 10-digit phone number"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirm_password: z.string().min(6, "Confirm password is required"),
    terms: z.literal(true, {
      errorMap: () => ({ message: "You must accept the vendor agreement" }),
    }),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });

export type VendorSignupInput = z.infer<typeof vendorSignupSchema>;

export const passwordResetSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
});

export type PasswordResetInput = z.infer<typeof passwordResetSchema>;

