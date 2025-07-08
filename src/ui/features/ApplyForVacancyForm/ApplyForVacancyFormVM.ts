"use client";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { toast } from "react-toastify";
import {
  ApplyForVacancyFormValues,
  applyForVacancySchema,
} from "@/core/entites/home/schemas/formValidations/applyForVacancySchema";

export const ApplyForVacancyFormVM = () => {
  const t = useTranslations("CareersPage");
  const translation = useTranslations("Error");
  const schema = applyForVacancySchema(translation);
  const methods = useForm<ApplyForVacancyFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      surname: "",
      mail: "",
      phone: "",
      cvUpload: undefined,
    },
  });

  const onSubmit = (data: ApplyForVacancyFormValues) => {
    console.log("Submitted data:", data);
    toast.success(t("successMessage"));
    methods.reset();
  };
  const onError = (errors: any) => {
    console.log("Form errors:", errors);
  };

  const submitHandler = methods.handleSubmit;

  return {
    methods,
    submitHandler,
    onSubmit,
    onError,
    t,
  };
};
