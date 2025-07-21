import { getTranslations } from "next-intl/server";
import { LogoSVG, UpArrowSVG } from "@public/vectors";
import HeaderWrapper from "./HeaderWrapper";
import MobileHeader from "./MobileHeader";
import DesktopNav from "./DesktopNav";
import { cn } from "@/core/utils/cn";
import { Link } from "@/i18n/navigation";
import { getLocale } from "next-intl/server";
import ChangeLanguage from "@/ui/components/ChangeLanguage";

const Header = async () => {
  const t = await getTranslations("HomePage");
  const locale = await getLocale();

  return (
    <HeaderWrapper>
      <div className="flex justify-between items-center relative">
        <Link href="/" locale={locale}>
          <LogoSVG />
        </Link>

        <div className="max-desktop:hidden flex items-center space-x-6">
          {/* Desktop Nav (client-side) */}
          <DesktopNav />

          {/* Change Language (server-side) */}
          <ChangeLanguage />

          <Link
            href={"/#contact" as typeof Link.prototype.href}
            className={cn(
              "rounded-[24px] h-12 px-4 flex items-center border-white text-white bg-brand-600 font-inter"
            )}
          >
            <div className="flex items-center sm:w-auto relative group/item overflow-hidden">
              <div className="whitespace-nowrap flex items-center gap-x-2 transform group-hover/item:-translate-y-10 transition duration-500 ease-in-out text-16px600">
                {t("contactUs")}{" "}
                <UpArrowSVG className="transform rotate-[135deg]" />
              </div>
              <div className="whitespace-nowrap absolute flex items-center gap-x-2 transform translate-y-full group-hover/item:translate-y-0 opacity-0 group-hover:opacity-100 transition duration-500 ease-in-out text-16px600">
                {t("contactUs")}{" "}
                <UpArrowSVG className="transform rotate-[135deg]" />
              </div>
            </div>
          </Link>
        </div>

        {/* Mobile Header (client-side) */}
        <MobileHeader />
      </div>
    </HeaderWrapper>
  );
};

export default Header;
