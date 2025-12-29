export const endpoints = {
  auth: () => `/api/auth/login`,
  createVacancy: () => `/api/vacancy/createVacancy`,
  getAllVacancies: () => `/api/vacancy/getVacancies`,
  getVacanciesById: (id: number, lang: string) =>
    `/api/vacancy/getVacancies/${id}?lang=${lang}`,
};
