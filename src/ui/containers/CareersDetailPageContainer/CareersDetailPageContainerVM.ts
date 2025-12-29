"use client";

import {
  useGetVacanciesApi,
  useGetVacanciesByIdApi,
} from "@/core/entites/vacancy/api/vacancy.api";
import { useLocale } from "next-intl";
import { useParams } from "next/navigation";

export const CareersDetailPageContainerVM = () => {
  const params = useParams();
  const slug = params.slug;

  // @ts-ignore
  const parts = slug?.split("-");
  const id = parts.pop(); // "6"
  const { data: careers } = useGetVacanciesApi();
  let locale = useLocale();
  console.log("idsdfghbn", locale);
  const { data: extractedData, isPending: isPendingGetVacanciesById } =
    useGetVacanciesByIdApi(Number(id), locale);
  // @ts-ignore
  const vacanciesGetById = extractedData?.data;
  return { vacanciesGetById, careers, isPendingGetVacanciesById };
};
