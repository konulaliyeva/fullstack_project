export type GetAllVacanciesResDTO = {
  id: number;
  title: string;
  location: string;
};
export type GetVacanciesByIdResDTO = {
  id: number;
  title: string;
  jobDescription: string;
  employmentType: string;
  jobType: string;
  location: string;
  createdDate: string;
  requiredSkills: string;
  responsibilites: string;
};
