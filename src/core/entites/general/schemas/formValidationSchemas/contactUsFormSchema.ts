import { useTranslations } from "next-intl";
import { z } from "zod";

export const contactUsFormSchema = (
  translation: ReturnType<typeof useTranslations>
) =>
  z.object({
    name: z.string().min(1, { message: translation("validationError") }),
    phone: z.string().min(1, { message: translation("validationError") }),
    message: z.string().min(1, { message: translation("validationError") }),
    email: z
      .string()
      .min(1, { message: translation("validationError") })
      .email({ message: translation("invalidEmail") }),
  });

export type contactUsFormSchemaValues = z.infer<
  ReturnType<typeof contactUsFormSchema>
>;
