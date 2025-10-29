import { ServicesBgSVG } from "@public/vectors";
import { getTranslations } from "next-intl/server";

export default async function ServicesSection() {
  const t = await getTranslations("HomePage");
  const ts = await getTranslations("ScrollSections");

  const serviceData = [
    {
      title: t("ourServices.towerInstallationServices"),
      description: [t("ourServices.towerInstallationServicesDetail1")],
    },
    {
      title: t("ourServices.maintenanceServices"),
      description: [t("ourServices.maintenanceServicesDetail1")],
    },
    {
      title: t("ourServices.ITsolutionsServices"),
      description: [t("ourServices.ITsolutionsServicesDetail1")],
    },
    {
      title: t("ourServices.monitoringServices"),
      description: [t("ourServices.monitoringServicesDetail1")],
    },
  ];

  return (
    <section id={ts("services")}>
      <div className="max-laptop:p-10 py-24 px-18 max-tablet:p-4 max-tablet:mt-24">
        <div className="flex flex-col justify-between items-center pb-16 max-laptop:pb-16 gap-4">
          <p className="max-laptop:text-48px700 text-64px700 ">
            {t("ourServices.servicesTitle")}
          </p>
          <div className="max-laptop:text-18px500 text-center text-18px500 text-gray-600 font-inter w-1/2 max-laptop:w-full ">
            <p> {t("ourServices.servicesDescription1")}</p>
            <p> {t("ourServices.servicesDescription2")}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 max-tablet:grid-cols-1 gap-4">
          {serviceData.map((service, index) => (
            <div
              key={index}
              className={`
        relative overflow-hidden group
        col-span-1
         rounded-[20px] p-8 sm:px-6 sm:py-10
        text-black transition duration-300 flex flex-col gap-y-24 bg-brand-25
      `}
            >
              <div className="absolute bottom-0 left-0 w-full h-0 bg-brand-800 rounded-[20px] z-0 transition-all duration-500 ease-in-out group-hover:h-full" />

              <div className="relative z-10 flex flex-col gap-4 ">
                <div
                  className={`absolute ${
                    index === 2 ? "-bottom-38" : "-bottom-32"
                  } left-[30%] max-desktop:left-[10%] max-laptop:left-[10%]
  transform translate-y-24 group-hover:translate-y-0 scale-75 opacity-0 group-hover:scale-100
  group-hover:opacity-100  transition-all duration-500 ease-in-out`}
                >
                  <ServicesBgSVG />
                </div>

                <div className="text-2xl font-bold group-hover:text-white">
                  {service.title}
                </div>

                {/* Description */}
                <div className="text-base font-inter text-gray-700 py-3 group-hover:text-white">
                  <ul className="">
                    {service.description.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Link Section */}
              <div className="relative z-10 mt-auto">
                {/* <div className="flex items-center sm:w-auto overflow-hidden text-gray-600"> */}
                {/* Top part of animated "see more" */}
                {/* <div className="flex items-center gap-x-2 transform group-hover:-translate-y-10 group-hover:text-white transition duration-500 ease-in-out font-semibold"> */}
                {/* {t("seeMore")}{" "} */}
                {/* <UpArrowSVG className="transform rotate-45" /> */}
                {/* </div> */}

                {/* Bottom part of animated "see more" */}
                {/* <div className="absolute flex items-center gap-x-2 transform translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition duration-500 ease-in-out font-semibold group-hover:text-white"> */}
                {/* {t("seeMore")}{" "} */}
                {/* <UpArrowSVG className="transform rotate-45" /> */}
                {/* </div> */}
                {/* </div> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
