// components/CareerCard.tsx
import React from "react";
import { LocationSVG, ServicesBgSVG, UpArrowSVG } from "@public/vectors";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import slugify from "slugify";
type CareerCardProps = {
  title: string;
  location: string;
  // company: string;
  // type: string;
  id: number;
  // logo: string;
  // postedAt: string;
  // category: string;
  // locationType: string;
};

const CareerCard: React.FC<CareerCardProps> = ({ title, id, location }) => {
  const locale = useLocale();
  const t = useTranslations("HomePage");
  console.log("id", id);
  return (
    <Link
      key={id}
      locale={locale}
      href={
        `/careers/${slugify(title, {
          lower: true,
        })}-${id}` as typeof Link.prototype.href
      }
      className="relative group bg-brand-25 max-tablet:bg-white max-tablet:border border-gray-200 rounded-xl p-4 transition max-w-[486px] h-[280px]"
    >
      <div className="absolute bottom-0 left-0 w-full h-0 bg-brand-800 rounded-[20px] z-0 transition-all duration-500 ease-in-out group-hover:h-full" />
      <div
        className="absolute bottom-26 left-[15%] transform translate-y-24 group-hover:translate-y-0 scale-75 opacity-0 group-hover:scale-100
                group-hover:opacity-100 transition-all duration-500 ease-in-out w-10 h-10"
      >
        <ServicesBgSVG />
      </div>

      {/* Location and Category */}
      <div className="relative z-10 mb-2 font-inter">
        {/* Desktop Layout (flex row) */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-x-2 text-14px500 text-gray-800 bg-white p-2 rounded-[8px]">
            <LocationSVG color="#48837E" />
            {location}
          </div>
        </div>
      </div>

      {/* Title */}
      <h2 className="relative z-10 font-inter max-tablet:text-24px600 text-30px600 text-gray-800 mt-12 mb-6 group-hover:text-white truncate">
        {title}
      </h2>
      <div className="mt-20 hidden max-tablet:flex justify-center items-center py-2 px-16 rounded-3xl bg-[#E8F3F0] ">
        <div className="flex items-center sm:w-auto overflow-hidden text-brand-600 group-hover:text-white">
          <div className="flex items-center gap-x-2 transform group-hover:-translate-y-10 transition duration-500 ease-in-out text-16px600 font-inter">
            {t("seeMore")} <UpArrowSVG className="transform rotate-45" />
          </div>

          <div className="absolute flex items-center text-brand-600 gap-x-2 transform translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition duration-500 ease-in-out text-16px600 font-inter">
            {t("seeMore")} <UpArrowSVG className="transform rotate-45" />
          </div>
        </div>
      </div>
      <div className="max-tablet:hidden block mt-20">
        <div className="flex items-center sm:w-auto overflow-hidden group-hover:text-white">
          <div className="flex items-center gap-x-2 transform group-hover:-translate-y-10 transition duration-500 ease-in-out text-16px600 font-inter">
            {t("seeMore")} <UpArrowSVG className="transform rotate-45" />
          </div>

          <div className="absolute flex items-center gap-x-2 transform translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition duration-500 ease-in-out text-16px600 font-inter">
            {t("seeMore")} <UpArrowSVG className="transform rotate-45" />
          </div>
        </div>
      </div>
      {/* Company and Arrow Button */}
    </Link>
  );
};

export default CareerCard;
