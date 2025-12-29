import {
  getAllVacanciesMapper,
  getVacanciesByIdMapper,
} from "../mapper/vacancy.mapper";
import { CreatedVacancyReqDTO } from "../req_dto/vacancy.req.dto";
import {
  createVacancyService,
  getAllVacanciesService,
  getVacanciesByIdService,
} from "../services/vacancy.service";
import { VacancyRespositoryType } from "./vacancy.repository.type";

const VacancyRespository: VacancyRespositoryType = {
  async createVacancy(body) {
    return await createVacancyService(body as CreatedVacancyReqDTO);
  },
  async getAllVacancies() {
    const vacancies = await getAllVacanciesService();
    return getAllVacanciesMapper.resDtoToModel(vacancies as any);
  },
  async getVacanciesById(id: number, lang: string) {
    const vacancies = await getVacanciesByIdService(id, lang);
    return getVacanciesByIdMapper.resDtoToModel(vacancies as any);
  },
};

export default VacancyRespository;
