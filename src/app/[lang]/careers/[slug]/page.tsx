import Breadcrumbs from "@/ui/components/BreadCrumbs";
import CareersDetailPageContainer from "@/ui/containers/CareersDetailPageContainer";
import { HomeSVG } from "@public/vectors";
import { getTranslations } from "next-intl/server";
export type VacancyDataModel = {
  id: number;
  title: string;
  desc: string;
  location: string;
  locType: string;
  employmentType: string;
  date: string;
  requiredSkills: string[];
  responsibilities: string[];
} | null;
export type CareerItem = {
  id: number;
  title: string;
  category: string;
  location: string;
  company: string;
  locationType: string;
  type: string;
  logo: string;
  postedAt: string;
};
const CareersDetailPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const id = slug.split("").pop();

  const vacancies = await getTranslations("Vacancies");
  const CareersMockData1 = await getTranslations("CareersMockData1");
  const CareersMockData2 = await getTranslations("CareersMockData2");
  // const CareersMockData3 = await getTranslations("CareersMockData3");

  const careers = [
    {
      id: 1,
      title: vacancies("1.title"),
      category: vacancies("1.category"),
      location: vacancies("1.location"),
      company: "AzTelco MMC",
      locationType: vacancies("1.locType"),
      type: vacancies("1.employmentType"),
      logo: "/logos/aztelco.png", // Path to company logo
      postedAt: vacancies("1.date"),
    },
    {
      id: 2,
      title: vacancies("2.title"),
      category: vacancies("2.category"),
      location: vacancies("2.location"),
      company: "AzTelco MMC",
      locationType: vacancies("1.locType"),
      type: vacancies("2.employmentType"),
      logo: "/logos/aztelco.png", // Path to company logo
      postedAt: vacancies("2.date"),
    },
  ];

  const getVacancyData = (): VacancyDataModel | null => {
    switch (Number(id)) {
      case 1:
        return {
          id: 1,
          title: CareersMockData1("vacancyTitle"),
          desc: CareersMockData1("vacancyDesc"),
          location: CareersMockData1("location"),
          locType: CareersMockData1("locType"),
          employmentType: CareersMockData1("employmentType"),
          date: CareersMockData1("date"),
          requiredSkills: [
            CareersMockData1("requiredSkills1"),
            CareersMockData1("requiredSkills2"),
            CareersMockData1("requiredSkills3"),
            CareersMockData1("requiredSkills4"),
            CareersMockData1("requiredSkills5"),
            CareersMockData1("requiredSkills6"),
            CareersMockData1("requiredSkills7"),
          ],
          responsibilities: [
            CareersMockData1("responsibilities1"),
            CareersMockData1("responsibilities2"),
            CareersMockData1("responsibilities3"),
            CareersMockData1("responsibilities4"),
            CareersMockData1("responsibilities5"),
            CareersMockData1("responsibilities6"),
          ],
        };
      case 2:
        return {
          id: 2,
          title: CareersMockData2("vacancyTitle"),
          desc: CareersMockData2("vacancyDesc"),
          location: CareersMockData2("location"),
          locType: CareersMockData2("locType"),
          employmentType: CareersMockData2("employmentType"),
          date: CareersMockData2("date"),
          requiredSkills: [
            CareersMockData2("requiredSkills1"),
            CareersMockData2("requiredSkills2"),
            CareersMockData2("requiredSkills3"),
            CareersMockData2("requiredSkills4"),
            CareersMockData2("requiredSkills5"),
            CareersMockData2("requiredSkills6"),
            CareersMockData2("requiredSkills7"),
            CareersMockData2("requiredSkills8"),
            CareersMockData2("requiredSkills9"),
            CareersMockData2("requiredSkills10"),
          ],
          responsibilities: [
            CareersMockData2("responsibilities1"),
            CareersMockData2("responsibilities2"),
            CareersMockData2("responsibilities3"),
            CareersMockData2("responsibilities4"),
            CareersMockData2("responsibilities5"),
            CareersMockData2("responsibilities6"),
            CareersMockData2("responsibilities7"),
            CareersMockData2("responsibilities8"),
          ],
        };
      default:
        return null;
    }
  };

  const currentVacancy = getVacancyData();
  const crumbs = [
    { id: 1, title: <HomeSVG />, href: "/" },
    { id: 2, title: "Karyera", href: "/careers" },
    { id: 3, title: currentVacancy?.title, href: "/careers/id" },
  ];
  return (
    <div className="relative top-[103px]">
      <Breadcrumbs crumbs={crumbs} />
      <CareersDetailPageContainer
        currentVacancy={currentVacancy}
        careers={careers}
      />
    </div>
  );
};

export default CareersDetailPage;
