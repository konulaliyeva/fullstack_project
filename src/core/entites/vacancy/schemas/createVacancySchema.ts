import { z } from "zod";

export const createVacancySchema = () =>
  z.object({
    title: z.string().min(1, "Bu xana doldurulmalıdır!"),
    jobDescription: z.string().min(1, "Bu xana doldurulmalıdır!"),
    employmentType: z.number(),
    jobType: z.number(),
    location: z.string().min(1, "Bu xana doldurulmalıdır!"),
    createdDate: z.string(),
    requiredSkills: z.string().min(1, "Bu xana doldurulmalıdır!"),
    responsibilites: z.string().min(1, "Bu xana doldurulmalıdır!"),
  });

export type CreateVacancyFormValues = z.infer<
  ReturnType<typeof createVacancySchema>
>;
