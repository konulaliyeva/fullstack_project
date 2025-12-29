import axiosInstance from "@/core/lib/axios.config";
import { endpoints } from "@/data/utils/endpoints";
import { CreatedVacancyReqDTO } from "../req_dto/vacancy.req.dto";
import {
  GetAllVacanciesResDTO,
  GetVacanciesByIdResDTO,
} from "../res_dto/vacancy.res.dto";
import { validator } from "@/core/helpers/validator";
import { getAllVacanciesSchema } from "../schemas/getAllVanciesSchema";
import { getVacanciesByIdSchema } from "../schemas/getVacanciesByIdSchema";

export const createVacancyService = async (body: CreatedVacancyReqDTO) => {
  const res = await axiosInstance.post(endpoints.createVacancy(), body);
  return res.data;
};

export const getAllVacanciesService = async () => {
  const res = await axiosInstance.get<GetAllVacanciesResDTO>(
    endpoints.getAllVacancies()
  );

  return validator({
    endpoint: endpoints.getAllVacancies(),
    schema: getAllVacanciesSchema,
    response: res.data,
  });
};

export const getVacanciesByIdService = async (id: number, lang: string) => {
  const res = await axiosInstance.get<GetVacanciesByIdResDTO>(
    endpoints.getVacanciesById(id, lang)
  );

  return validator({
    endpoint: endpoints.getVacanciesById(id, lang),
    schema: getVacanciesByIdSchema,
    response: res.data,
  });
};
