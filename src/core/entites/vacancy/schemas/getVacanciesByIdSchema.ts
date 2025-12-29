import { z } from "zod";

export const getVacanciesByIdSchema = z.object({
  id: z.number(),
  title: z.string(),
  location: z.string(),
  createdAt: z.string(),
  jobDescription: z.string(),
  responsibilites: z.string(),
  requiredSkills: z.string(),
  employmentType: z.string(),
  jobType: z.string(),
});
