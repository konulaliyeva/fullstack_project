import CareerCard from "@/ui/components/CareerCard";
import Pagination from "@/ui/shared/Pagination";
import { getTranslations } from "next-intl/server";

const CareersPageContainer = async () => {
  const t = await getTranslations("CareersPage");
  const vacancies = await getTranslations("Vacancies");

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
    {
      id: 3,
      title: vacancies("3.title"),
      category: vacancies("3.category"),
      location: vacancies("3.location"),
      company: "AzTelco MMC",
      locationType: vacancies("3.locType"),
      type: vacancies("3.employmentType"),
      logo: "/logos/aztelco.png", // Path to company logo
      postedAt: vacancies("3.date"),
    },
    {
      id: 4,
      title: vacancies("3.title"),
      category: vacancies("3.category"),
      location: vacancies("3.location"),
      company: "AzTelco MMC",
      locationType: vacancies("3.locType"),
      type: vacancies("3.employmentType"),
      logo: "/logos/aztelco.png", // Path to company logo
      postedAt: vacancies("3.date"),
    },
  ];

  return (
    <div className="relative  bg-white px-20 max-mobile:px-4 max-laptop:mb-16 mb-60 ">
      <div className="relative z-10 py-10">
        <h1 className="mb-16 text-64px700 font-bai text-gray-800 ">
          {t("title")}
        </h1>
        {/* <p className="text-gray-500 font-inter text-20px500 mt-2 mb-16">{t("description")}</p> */}
        <div className="grid grid-cols-4 max-mobile:grid-cols-1 max-tablet:grid-cols-1 max-laptop:grid-cols-2 gap-6 max-desktop:mb-32">
          {careers.map((job) => (
            <CareerCard
              key={job.id}
              id={job.id}
              title={job.title}
              location={job.location}
              company={job.company}
              type={job.type}
              category={job.category}
              postedAt={job.postedAt}
              logo={job.logo}
              locationType={job.locationType}
            />
          ))}
        </div>
        <div className="mt-16 mb-28 hidden">
          <Pagination total={100} />
        </div>
      </div>
    </div>
  );
};

export default CareersPageContainer;
