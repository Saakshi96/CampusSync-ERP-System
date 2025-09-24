import { z } from "zod";

export const departmentSchema = z.object({
  // Department name, required and non-empty.
  name: z.string({
    required_error: "Department Name is required.",
    invalid_type_error: "Department Name must be a string."
  }).min(1, { message: "Department Name cannot be empty." }),


  code: z.string({
    required_error: "Department Code is required.",
    invalid_type_error: "Department Code must be a string."
  }).min(1, { message: "Department Code cannot be empty." }),


  contactEmail: z.string()
    .email({ message: "Invalid email address." }),


  contactPhone: z.string()
    .regex(/^(\+\d{1,3})?\s?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/, {
      message: "Invalid phone number format."
    }),


  status: z.enum(["active", "inactive"], {
    required_error: "Status is required.",
    invalid_type_error: "Status must be either 'active' or 'inactive'."
  }).default("active"),
});

