import { z } from "zod";

export const getAllVacanciesSchema = z.array(
  z.object({
    id: z.number(),
    title: z.string(),
    location: z.string(),
  })
);
