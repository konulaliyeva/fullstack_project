"use client";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import {
  contactUsFormSchema,
  contactUsFormSchemaValues,
} from "../../../core/entites/general/schemas/formValidationSchemas/contactUsFormSchema";

export const ContactUsFormVM = () => {
  const t = useTranslations("ContactPage");
  const translation = useTranslations("Error");
  const schema = contactUsFormSchema(translation);
  const methods = useForm<contactUsFormSchemaValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: undefined,
    },
  });

  const onSubmit = (data: contactUsFormSchemaValues) => {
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
