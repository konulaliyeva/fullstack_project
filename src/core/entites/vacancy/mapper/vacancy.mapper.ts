import {
  GetAllVacanciesModel,
  GetVacanciesByIdModel,
} from "../models/vacancy.model";
import {
  GetAllVacanciesResDTO,
  GetVacanciesByIdResDTO,
} from "../res_dto/vacancy.res.dto";

export const getAllVacanciesMapper = {
  resDtoToModel: (dto: GetAllVacanciesResDTO): GetAllVacanciesModel => {
    return dto;
  },
};

export const getVacanciesByIdMapper = {
  resDtoToModel: (dto: GetVacanciesByIdResDTO): GetVacanciesByIdModel => {
    return dto;
  },
};
