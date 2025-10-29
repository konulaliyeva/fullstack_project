import { getTranslations } from "next-intl/server";

export default async function HeroSection() {
  const t = await getTranslations("HomePage");
  const ts = await getTranslations("ScrollSections");

  return (
    <section id={ts("about")} className="bg-gray-50">
      <div className="flex max-tablet:flex-col items-center justify-between gap-x-12 py-24 px-18 max-tablet:p-4 ">
        <div>
          <p className="text-40px700 min-monitor:text-48px700">
            {t("aboutSection.description")}
          </p>
        </div>
        <div className="max-w-3xl">
          <p className="text-24px600 max-tablet:text-20px600 max-tablet:mt-12">
            {t("aboutSection.detailTitle")}
          </p>
          <p className="text-18px500 py-8 max-tablet:text-16px500">
            {t("aboutSection.detailDescription1")}
          </p>
          <p className="text-18px500 max-tablet:text-16px500">
            {t("aboutSection.detailDescription2")}
          </p>
        </div>
      </div>
    </section>
  );
}
