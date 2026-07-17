import parsePhoneNumberFromString from "libphonenumber-js";
import { z } from "zod";

export const leadSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(100),
  lastName: z.string().trim().min(1, "Last name is required").max(100),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .transform((val) => val.replace(/\D/g, "")) // step 1: sirf digits
    .transform((val) => (val.length === 10 ? `1${val}` : val)) // step 2: auto-prefix
    .refine((val) => /^1[2-9]\d{9}$/.test(val), {
      message: "Enter a valid 10-digit US phone number",
    })
    .refine(
      (val) => {
        const phone = parsePhoneNumberFromString(`+${val}`);
        return phone?.isValid() && phone.country === "US";
      },
      {
        message: "Please enter a valid US phone number.",
      },
    ),

  zipCode: z
    .string()
    .trim()
    .min(1, "ZIP code is required")
    .regex(/^\d{5}$/, "ZIP code must be exactly 5 digits"),
  carYear: z.number({ error: "Select a car year" }).int().min(2000).max(2100),
  carMake: z.string().trim().min(1, "Select a car make"),
  carModel: z.string().trim().min(1, "Select a car model"),
});

export type LeadInput = z.infer<typeof leadSchema>;
