"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { toast } from "react-toastify";
import {} from "@/core/entites/vacancy/schemas/applyForVacancySchema";
import {
  CreateVacancyFormValues,
  createVacancySchema,
} from "@/core/entites/vacancy/schemas/createVacancySchema";
import { useState } from "react";
import { useCreateVacancyApi } from "@/core/entites/vacancy/api/vacancy.api";
import { toastNotification } from "@/core/utils/toastNotification";
import { useRouter } from "next/router";

export const CreateVacancyFormVM = () => {
  const [requiredSkillsValue, requiredSkillsSetValue] = useState("");
  const [responsibilitesValue, responsibilitesSetValue] = useState("");
  const createVacancy = useCreateVacancyApi();

  const methods = useForm<CreateVacancyFormValues>({
    resolver: zodResolver(createVacancySchema()),
    defaultValues: {
      title: "",
      jobDescription: "",
      employmentType: 0,
      jobType: 0,
      createdDate: "",
      location: "",
      requiredSkills: "",
      responsibilites: "",
    },
  });

  const onSubmit = (data: CreateVacancyFormValues) => {
    console.log("Submitted data:", data);
    createVacancy.mutate(data, {
      onSuccess: () => {
        toastNotification("success", "Vakansiyanız uğurla yaradıldı!");
      },
      onError: (error) => {
        toastNotification("error", "error");
        console.log("err", error);
      },
    });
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
    responsibilitesValue,
    requiredSkillsValue,
    requiredSkillsSetValue,
    responsibilitesSetValue,
    createVacancy,
  };
};
