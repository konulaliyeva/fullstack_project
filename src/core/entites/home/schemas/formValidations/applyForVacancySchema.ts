import { useTranslations } from "next-intl";
import { z } from "zod";

export const applyForVacancySchema = (
  translation: ReturnType<typeof useTranslations>
) =>
  z.object({
    name: z.string().min(1, { message: translation("validationError") }),
    surname: z.string().min(1, { message: translation("validationError") }),
    mail: z
      .string()
      .min(1, { message: translation("validationError") })
      .email({ message: translation("invalidEmail") }),
    phone: z.string().min(1, { message: translation("validationError") }),
    cvUpload: z
      .custom<File>((file) => file instanceof File, {
        message: translation("validationError"),
      })
      .refine((file) => file.size <= 5 * 1024 * 1024, {
        message: translation("fileSizeExceeded"),
      })
      .refine((file) => file.type === "application/pdf", {
        message: translation("onlyPdfAllowed"),
      }),
  });

export type ApplyForVacancyFormValues = z.infer<
  ReturnType<typeof applyForVacancySchema>
>;
