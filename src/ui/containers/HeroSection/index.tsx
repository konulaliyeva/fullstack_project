import VideoSrc from "@public/video/animation.mp4";
import "./style.css";
import { UpArrowSVG } from "@public/vectors";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function HeroSection() {
  const t = await getTranslations("HomePage");

  return (
    <div
      id="hero"
      className="relative top-28 w-full max-w-[95%] md:max-w-[90%] lg:max-w-[85%] xl:max-w-[1400px] 2xl:max-w-[1700px] h-[80vh] md:h-[720px] mx-auto rounded-3xl overflow-hidden"
    >
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src={VideoSrc}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,_#003B3B_0%,_rgba(0,59,59,0.24)_100%)]" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-start justify-center h-full text-white px-24 max-tablet:px-6">
        <h1 className="whitespace-break-spaces text-72px700 max-tablet:text-48px700 leading-tight mb-6 md:mb-8">
          {t("title.main")} <br />
          <span className="block">{t("title.sub")}</span>
        </h1>

        <p className="text-18px400 font-inter mb-6 md:mb-8 max-w-xl md:max-w-3xl">
          {t("description")}
        </p>

        <div className="flex  max-tablet:flex-col gap-4 sm:gap-6">
          <Link
            href={"/#contact" as typeof Link.prototype.href}
            className="bg-white border-2 border-white text-black rounded-full h-12 sm:h-14 px-6 flex items-center"
          >
            <div className="flex items-center relative group overflow-hidden font-inter">
              <div className="whitespace-nowrap flex items-center text-[16px] sm:text-[18px] font-semibold gap-x-2 transform group-hover:-translate-y-10 transition duration-500 ease-in-out">
                {t("contactUs")}
                <UpArrowSVG />
              </div>
              <div className="absolute flex items-center text-[16px] sm:text-[18px] font-semibold gap-x-2 transform translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition duration-500 ease-in-out">
                {t("contactUs")} <UpArrowSVG />
              </div>
            </div>
          </Link>

          <Link
            href={"/#about" as typeof Link.prototype.href}
            className="bg-white/10 border-2 border-white/10 text-white rounded-full h-12 sm:h-14 px-6 flex items-center"
          >
            <div className="flex items-center relative group overflow-hidden font-inter">
              <div className="text-18px600 flex items-center gap-x-2 transform group-hover:-translate-y-10 transition duration-500 ease-in-out">
                {t("ourServicesTitle")}
                <UpArrowSVG className="transform rotate-[135deg]" />
              </div>
              <div className="absolute text-18px600 flex items-center gap-x-2 transform translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition duration-500 ease-in-out">
                {t("ourServicesTitle")}
                <UpArrowSVG className="transform rotate-[135deg]" />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
