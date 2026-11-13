import { z } from "zod";

export const deviceItemSchema = z.object({
  id: z.string().optional(),
  category_id: z.string().min(1, "Please select a device category"),
  brand: z.string().trim().min(1, "Brand name is required"),
  model_name: z.string().trim().min(1, "Model name or series is required"),
  approximate_age_years: z.coerce
    .number()
    .min(0, "Age cannot be negative")
    .max(30, "Age seems unusually high (max 30 years)"),
  powers_on: z.boolean().default(true),
  has_charger: z.boolean().default(false),
  condition_description: z
    .string()
    .trim()
    .min(10, "Please provide at least 10 characters detailing the physical and operational condition"),
  serial_number: z.string().trim().optional(),
  images: z.array(z.string()).default([]),
});

export type DeviceItemFormData = z.infer<typeof deviceItemSchema>;

export const pickupAddressSchema = z.object({
  street_address: z.string().trim().min(5, "Street address must be at least 5 characters"),
  apartment_suite: z.string().trim().optional(),
  city: z.string().trim().min(2, "City is required"),
  state: z.string().trim().min(2, "State is required"),
  postal_code: z
    .string()
    .trim()
    .regex(/^[1-9][0-9]{5}$/, "Please enter a valid 6-digit PIN code"),
  landmark: z.string().trim().optional(),
  contact_phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit mobile number"),
});

export type PickupAddressFormData = z.infer<typeof pickupAddressSchema>;

export const pickupScheduleSchema = z.object({
  scheduled_date: z.string().min(1, "Please select a pickup date"),
  scheduled_time_slot: z.enum([
    "09:00 - 12:00 (Morning)",
    "13:00 - 16:00 (Afternoon)",
    "17:00 - 20:00 (Evening)",
  ], {
    errorMap: () => ({ message: "Please select a preferred time slot" }),
  }),
});

export type PickupScheduleFormData = z.infer<typeof pickupScheduleSchema>;

export const ewasteSubmissionSchema = z.object({
  submission_type: z.enum(["sell", "donate"], {
    errorMap: () => ({ message: "Please choose whether to sell or donate" }),
  }),
  items: z
    .array(deviceItemSchema)
    .min(1, "At least one device must be added to your submission"),
  address: pickupAddressSchema,
  schedule: pickupScheduleSchema,
  accept_inspection_terms: z.boolean().refine((val) => val === true, {
    message: "You must acknowledge that valuations are finalized only after physical bench inspection.",
  }),
});

export type EwasteSubmissionFormData = z.infer<typeof ewasteSubmissionSchema>;

