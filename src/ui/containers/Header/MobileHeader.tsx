"use client";

import { useState } from "react";
import ChangeLanguage from "@/ui/components/ChangeLanguage";
import {
  HamburgerSVG,
  UpArrowSVG,
  CloseSVG,
  CheckSVG,
  LogoSVG,
} from "@public/vectors";
import { cn } from "@/core/utils/cn";
import { useLocale, useTranslations } from "next-intl";
import { ChangeLanguageEnum } from "@/data/enum/change_language.enum";
import { Link } from "@/i18n/navigation";

const MobileHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("HomePage");

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => {
    setIsOpen(false);
  };

  const navLinks: {
    id: number;
    label: string;
    path:
      | "/#services"
      | "/#partners"
      | "/careers"
      | "/#contact"
      | "/"
      | "/#about";
  }[] = [
    { id: 1, label: t("navigation.about"), path: "/#about" },
    {
      id: 2,
      label: t("navigation.services"),
      path: "/#services",
    },

    { id: 3, label: t("navigation.partners"), path: "/#partners" },
    { id: 4, label: t("navigation.career"), path: "/careers" },
  ];
  const locale = useLocale();

  return (
    <div className="hidden max-desktop:block">
      <button
        onClick={toggleMenu}
        className="rounded-full p-3 bg-white flex justify-between items-center"
        aria-label="Toggle Mobile Menu"
      >
        <HamburgerSVG />
      </button>

      {isOpen && (
        <div className="fixed top-0 left-0 w-full h-screen bg-white  z-50 p-6">
          <div className="flex justify-between items-center mb-6 py-6 border-b border-gray-200">
            <Link href="/" locale={locale}>
              <LogoSVG />
            </Link>
            <button
              onClick={closeMenu}
              aria-label="Close Menu"
              className="w-12 h-12 flex justify-center items-center rounded-[24px] border border-gray-200"
            >
              <CloseSVG />
            </button>
          </div>

          <nav className="flex flex-col my-6 space-y-2 fon-inter pb-14">
            <h1 className="text-36px700 pb-6">
              <span> {t("titleMobile")}</span>
            </h1>
            {navLinks.map(({ id, label, path }) => (
              <div key={id}>
                <Link
                  href={path as typeof Link.prototype.href}
                  onClick={closeMenu}
                  className="flex justify-between text-16px500 text-base border-b border-gray-200 items-center group/item p-5 text-left hover:bg-gray-100"
                >
                  {label}
                  <CheckSVG
                    className="hidden group-hover/item:flex"
                    color="#000"
                  />
                </Link>
              </div>
            ))}
          </nav>

          {/* Language switch */}
          <div className="my-6">
            <ChangeLanguage variant={ChangeLanguageEnum.MOBILE} />
          </div>

          {/* Contact Button */}
          <Link
            href={"/#contact" as typeof Link.prototype.href}
            className={cn(
              "fixed bottom-6 left-1/2 -translate-x-1/2 rounded-[24px] w-10/12 h-12 px-4 flex items-center justify-center border-white text-white bg-brand-600 font-inter",
              "group-data-[home=true]:bg-brand-600 group-data-[home=true]:text-white  group-data-[submitted=true]:bg-brand-600 group-data-[submitted=true]:text-white"
            )}
          >
            <div className="flex items-center gap-x-2 text-16px600">
              {t("contactUs")} <UpArrowSVG />
            </div>
          </Link>
        </div>
      )}
    </div>
  );
};

export default MobileHeader;
