import { requiredSelectZodError } from "@/core/utils/requiredSelectZodError";
import { z } from "zod";

export const applyForContactSchema = () => {
  return z.object({
    name: z.string(requiredSelectZodError("Bu xana doldurulmalıdır")),
    email: z.string(requiredSelectZodError("Bu xana doldurulmalıdır")),
    phone: z.string(requiredSelectZodError("Bu xana doldurulmalıdır")),
    message: z.string(requiredSelectZodError("Bu xana doldurulmalıdır")),
  });
};
