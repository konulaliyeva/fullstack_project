import {
  GetAllVacanciesModel,
  GetVacanciesByIdModel,
} from "../models/vacancy.model";
import { CreatedVacancyReqDTO } from "../req_dto/vacancy.req.dto";

export type VacancyRespositoryType = {
  createVacancy(body: CreatedVacancyReqDTO): Promise<any>;
  getAllVacancies(): Promise<GetAllVacanciesModel>;
  getVacanciesById(id: number, lang: string): Promise<GetVacanciesByIdModel>;
};
