import { z } from 'zod';

export const patientSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  dateOfBirth: z.date({
    required_error: "A date of birth is required.",
  }),
  gender: z.enum(['Male', 'Female', 'Other'], {
    required_error: "Gender is required.",
  }),
  contact: z.string().min(10, { message: 'Contact number must be at least 10 digits.' }),
  lastVisit: z.date({
    required_error: "A last visit date is required.",
  }),
});

export type Patient = z.infer<typeof patientSchema> & { id: string };
