"use client";
import { CalendarSVG, ClockSVG, HourglassSVG, PinSVG } from "@public/vectors";
import parse from "html-react-parser";

import CareerCard from "@/ui/components/CareerCard";
import ApplyForVacancyForm from "@/ui/features/ApplyForVacancyForm/ApplyForVacancyForm";

import CopyButtonComponent from "./ClientButtonComponents";
import SocialMediaComponent from "./SocialMediaComponent";
import { CareersDetailPageContainerVM } from "./CareersDetailPageContainerVM";
import { useTranslations } from "use-intl";
import { formatDate } from "@/core/helpers/convertUTCDateToLocalDate";
import Loading from "@/ui/shared/Loading";
import BulletList from "@/core/utils/normalizeQuillHtml";

const CareersDetailPageContainer = () => {
  const { vacanciesGetById, careers, isPendingGetVacanciesById } =
    CareersDetailPageContainerVM();
  const t = useTranslations("CareersPage");
  const linkToCopy =
    "www.aztelco.az/news/many desktop publishing packages and web page editors";
  console.log("vacanciesGetById", vacanciesGetById);

  return (
    <div>
      {isPendingGetVacanciesById ? (
        <Loading />
      ) : (
        <div className="mx-auto max-tablet:px-4 px-20 py-8 flex flex-col gap-8">
          {/* === Left Column (Main Content) === */}
          <div className="flex max-laptop:flex-col ">
            <div className="flex flex-col gap-y-12 flex-grow">
              {/* Job Title & Meta Info */}
              <div>
                <h1 className="max-laptop:text-40px700 text-48px700 font-inter text-gray-800 leading-tight">
                  {vacanciesGetById?.title}
                </h1>
                {/* <div className="max-laptop:grid max-laptop:grid-cols-2 max-laptop:gap-x-4 gap-y-4 flex items-center gap-x-12 text-gray-500 text-16px500 font-inter mt-6 shrink-0">
                  <p className="flex items-center gap-x-2">
                    <PinSVG /> {vacanciesGetById?.location}
                  </p>
                  <p className="flex items-center gap-x-2">
                    <HourglassSVG /> {vacanciesGetById?.detail.employmentType}
                  </p>
                  <p className="flex items-center gap-x-2">
                    <CalendarSVG /> {formatDate(vacanciesGetById?.createdAt)}
                  </p>
                  <p className="flex items-center gap-x-2">
                    <HourglassSVG /> {vacanciesGetById?.detail.jobType}
                  </p>
                </div> */}
              </div>

              {/* Job Description */}
              <section className="max-w-6xl">
                <h2 className="text-24px600 text-gray-800 mb-4">
                  {t("jobDescription")}
                </h2>
                <p className="text-gray-500 text-16px500 leading-relaxed mb-4">
                  {vacanciesGetById?.jobDescription}
                </p>
              </section>

              {/* Requirements */}
              <section className="max-w-6xl">
                <h2 className="text-24px600 text-gray-800 mb-4">
                  {t("responsibilities")}
                </h2>
                {<BulletList content={vacanciesGetById?.responsibilites} />}
              </section>
              <section className="max-w-6xl">
                <h2 className="text-24px600 text-gray-800 mb-4">
                  {t("requiredSkills")}
                </h2>
                {<BulletList content={vacanciesGetById?.requiredSkills} />}
              </section>
              {/* Share Section */}
              <div className="flex items-center gap-4 my-6">
                <span className=" text-24px600 text-gray-800 font-inter">
                  {" "}
                  {t("share")}
                </span>
              </div>
              <div className="flex max-tablet:flex-col max-tablet:items-start gap-y-4 max-tablet:gap-x-0 gap-x-6 items-end ">
                {/* Social Icons */}
                <SocialMediaComponent />

                {/* Link Copy Input */}
                <div className="flex items-center w-full  bg-gray-50 border border-gray-300 rounded-full pl-4 font-inter">
                  <input
                    type="text"
                    readOnly
                    value={linkToCopy}
                    className="flex-1 bg-transparent outline-none text-14px500 text-gray-600 truncate pr-4 shrink-0"
                  />
                  <CopyButtonComponent />
                </div>
              </div>
            </div>

            {/* === Right Column (Sidebar) === */}
            <aside className="bg-white rounded-2xl max-tablet:w-full h-max w-[456px] border border-gray-200 p-6 flex flex-col gap-y-8 max-laptop:mt-12 mt-0 ">
              <h2 className="text-24px600 text-gray-800 font-inter">
                {t("applyForVacancy")}
              </h2>
              <ApplyForVacancyForm />
            </aside>
          </div>

          {/* === Full-width Other Vacancies === */}
          <div className="">
            <h1 className="text-40px700 font-bai text-gray-800 mt-12 mb-6">
              {t("otherVacancies")}
            </h1>
            <div className="grid grid-cols-4 max-mobile:grid-cols-1 max-tablet:grid-cols-1 max-laptop:grid-cols-2 gap-6 mb-36">
              {
                // @ts-ignore
                careers?.data
                  .filter((job: any) => job.id !== vacanciesGetById?.id)
                  .map((job: any) => (
                    <CareerCard
                      key={job.id}
                      id={job.id}
                      title={job.title}
                      location={job.location}
                    />
                  ))
              }
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareersDetailPageContainer;
