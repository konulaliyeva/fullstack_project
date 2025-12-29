export type CreateVacancyModel = {
  title: string;
  employmentType: number;
  jobType: number;
  location: string;
  createdDate: string;
  requiredSkills: string;
  responsibilites: string;
};

export type GetAllVacanciesModel = {
  id: number;
  title: string;
  location: string;
};

export type GetVacanciesByIdModel = {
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
