import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
const fullNameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)+$/;

// ✅ Zod schema
export const BasicUserSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, { message: "Full name must be at least 3 characters." })
    .refine((v) => fullNameRegex.test(v), {
      message:
        "Full name must include at least two words and contain only letters, spaces, hyphens or apostrophes.",
    }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email({ message: "Invalid email address." }),
  phone: z
    .string()
    .trim()
    .min(7, { message: "Phone number is too short." })
    .max(20, { message: "Phone number is too long." }),
});

export const PatientFormValidation = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  phone: z.string().refine((val) => /^\+\d{10,15}$/.test(val)),
  birthDate: z.date(),
  gender: z.enum(["male", "female", "other"]),
  address: z.string().min(5).max(500),
  occupation: z.string().min(2).max(500),
  emergencyContactName: z.string().min(2).max(50),
  emergencyContactNumber: z
    .string()
    .refine((val) => /^\+\d{10,15}$/.test(val)),
  primaryPhysician: z.string().min(2),
  insuranceProvider: z.string().min(2).max(50),
  insurancePolicyNumber: z.string().min(2).max(50),
  allergies: z.string().optional(),
  currentMedication: z.string().optional(),
  familyMedicalHistory: z.string().optional(),
  pastMedicalHistory: z.string().optional(),
  identificationType: z.string().optional(),
  identificationNumber: z.string().optional(),
  identificationDocument: z.array(z.instanceof(File)).optional(), // ✅ fixed
 treatmentConsent: z
  .boolean()
  .refine((v) => v === true, { message: "You must consent to treatment" }),

disclosureConsent: z
  .boolean()
  .refine((v) => v === true, { message: "You must consent to disclosure" }),

privacyConsent: z
  .boolean()
  .refine((v) => v === true, { message: "You must consent to privacy" }),

});