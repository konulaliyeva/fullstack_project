import { CreateVacancyModel } from "../models/vacancy.model";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import VacancyRespository from "../repository";
import { ERevalidateTags } from "@/data/enum/revalidate_tags.enum";

export const useCreateVacancyApi = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateVacancyModel) => {
      return await VacancyRespository.createVacancy(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({});
    },
  });
};

export const useGetVacanciesApi = () => {
  return useQuery({
    queryKey: [ERevalidateTags.GETALLVACANCIES],
    queryFn: () => {
      return VacancyRespository.getAllVacancies();
    },
  });
};

export const useGetVacanciesByIdApi = (id: number, lang: string) => {
  return useQuery({
    queryKey: [ERevalidateTags.GETALLVACANCIESBYID],
    queryFn: () => {
      return VacancyRespository.getVacanciesById(id, lang);
    },
  });
};
