import { z } from "zod";

const qualificationSchema = z.object({
  degree: z.string().nonempty("Degree is required."),
  discipline: z.string().optional(),
  institute: z.string().optional(),
  year: z.string().regex(/^(19|20)\d{2}$/, "Invalid year format (e.g., 2023).").optional().or(z.literal('')),
});


export const addFacultySchema = z.object({
  name: z.string().min(1, "Name is required."),
  designation: z.enum([
    "Professor",
    "Associate Professor",
    "Assistant Professor",
    "Lecturer",
    "Adjunct",
    "Visiting",
    "Lab Assistant",
  ]),
  joinDate: z.string().nonempty("Join Date is required."),
  experienceYears: z.string().regex(/^(0|[1-9]\d*)$/, "Experience must be a non-negative number.").optional().or(z.literal('')),
  primaryDeptId: z.string().nonempty("Primary Department is required."),
  qualifications: z.array(qualificationSchema).optional(),
  specializations: z.array(z.string()).optional(),
  workloadLimits: z.object({
    maxWeeklyHours: z.string().regex(/^(1|[1-9]\d*)$/, "Must be a positive number.").optional(),
    maxDailyHours: z.string().regex(/^(1|[1-9]\d*)$/, "Must be a positive number.").optional(),
  }),
  contacts: z.object({
    email: z.string().email("Invalid email address."),
    phone: z.string().length(10, "Phone number must be exactly 10 digits."),
  }),
  photo: z.string().url("Invalid URL format.").optional().or(z.literal('')),
  status: z.enum(["active", "inactive", "on-leave"]),
});