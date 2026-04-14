import { z } from "zod";

export const patientInfoSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name must not exceed 100 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Full name can only contain letters, spaces, hyphens, and apostrophes"),
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine((val) => {
      const date = new Date(val);
      const now = new Date();
      return date < now;
    }, "Date of birth must be in the past"),
  patientId: z
    .string()
    .min(4, "Patient ID must be at least 4 characters")
    .max(20, "Patient ID must not exceed 20 characters")
    .regex(/^[A-Z0-9-]+$/i, "Patient ID can only contain letters, numbers, and hyphens"),
  contactEmail: z.string().email("Please enter a valid email address"),
  contactPhone: z
    .string()
    .min(1, "Contact phone is required")
    .regex(/^[\d\s\-\+\(\)]+$/, "Please enter a valid phone number")
    .min(10, "Phone number must be at least 10 digits"),
  relationship: z.enum(["self", "family_member", "caregiver", "other"], {
    required_error: "Please select your relationship to the patient",
  }),
});

export const incidentDetailsSchema = z.object({
  type: z.enum(["grievance", "incident", "complaint", "feedback"], {
    required_error: "Please select a grievance type",
  }),
  severity: z.enum(["low", "medium", "high", "critical"], {
    required_error: "Please select a severity level",
  }),
  department: z.enum(
    [
      "emergency",
      "cardiology",
      "neurology",
      "oncology",
      "pediatrics",
      "orthopedics",
      "radiology",
      "pharmacy",
      "billing",
      "administration",
      "nursing",
      "surgery",
      "other",
    ],
    { required_error: "Please select a department" }
  ),
  dateOfIncident: z
    .string()
    .min(1, "Date of incident is required")
    .refine((val) => {
      const date = new Date(val);
      const now = new Date();
      return date <= now;
    }, "Date of incident cannot be in the future"),
  timeOfIncident: z.string().min(1, "Time of incident is required"),
  locationDescription: z
    .string()
    .min(5, "Location description must be at least 5 characters")
    .max(200, "Location description must not exceed 200 characters"),
  staffInvolved: z.string().max(500, "Staff involved must not exceed 500 characters").optional().default(""),
});

export const narrativeInfoSchema = z.object({
  description: z
    .string()
    .min(50, "Description must be at least 50 characters")
    .max(5000, "Description must not exceed 5000 characters"),
  immediateAction: z
    .string()
    .max(2000, "Immediate action description must not exceed 2000 characters")
    .optional()
    .default(""),
  desiredResolution: z
    .string()
    .min(10, "Please describe your desired resolution (min 10 characters)")
    .max(2000, "Desired resolution must not exceed 2000 characters"),
  witnesses: z.string().max(500, "Witnesses field must not exceed 500 characters").optional().default(""),
  hasDocumentation: z.boolean().default(false),
  additionalComments: z
    .string()
    .max(2000, "Additional comments must not exceed 2000 characters")
    .optional()
    .default(""),
});

export const contactPreferencesSchema = z.object({
  preferredContactMethod: z.enum(["email", "phone", "mail"], {
    required_error: "Please select a preferred contact method",
  }),
  preferredContactTime: z.enum(["morning", "afternoon", "evening", "anytime"], {
    required_error: "Please select a preferred contact time",
  }),
  consentToContact: z.boolean().refine((val) => val === true, {
    message: "You must consent to be contacted to submit this form",
  }),
  consentToShareWithDepartment: z.boolean().default(false),
  requiresInterpreter: z.boolean().default(false),
  interpreterLanguage: z.string().max(50, "Language must not exceed 50 characters").optional().default(""),
});

export const fullGrievanceSchema = z.object({
  patientInfo: patientInfoSchema,
  incidentDetails: incidentDetailsSchema,
  narrativeInfo: narrativeInfoSchema,
  contactPreferences: contactPreferencesSchema,
});

export type PatientInfoFormData = z.infer<typeof patientInfoSchema>;
export type IncidentDetailsFormData = z.infer<typeof incidentDetailsSchema>;
export type NarrativeInfoFormData = z.infer<typeof narrativeInfoSchema>;
export type ContactPreferencesFormData = z.infer<typeof contactPreferencesSchema>;
export type FullGrievanceFormData = z.infer<typeof fullGrievanceSchema>;
