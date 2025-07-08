import { Link } from "@/i18n/navigation";
import {
  FaviconSVG,
  FbSVG,
  FooterLogoSVG,
  InstaSVG,
  LinkedinSVG,
  TgSVG,
} from "@public/vectors";
import { getLocale, getTranslations } from "next-intl/server";
import React from "react";

const Footer = async () => {
  const t = await getTranslations("Footer");
  const locale = await getLocale();

  //
  const navLinks: {
    id: number;
    label: string;
    path:
      | "/#services"
      | "/#partners"
      | "/careers"
      | "/contact"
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
  const socialLinks = [
    { href: "#", icon: <InstaSVG /> },
    { href: "#", icon: <FbSVG /> },
    { href: "#", icon: <TgSVG /> },
    { href: "#", icon: <LinkedinSVG /> },
  ];
  return (
    <section id="footer">
      <div className="relative py-24 px-18 max-laptop:px-4 max-laptop:py-24 bg-brand-800 overflow-hidden">
        <div className="absolute inset-0 z-0 flex items-center justify-center ">
          <FaviconSVG className="object-contain" />
        </div>
        <div className="relative flex max-laptop:flex-col justify-between items-center  max-laptop:justify-start max-laptop:items-start">
          <div>
            <FooterLogoSVG />
          </div>
          <div className="max-laptop:hidden flex max-laptop:flex-col">
            {navLinks.map(({ id, label, path }) => (
              <Link
                key={id}
                href={path as typeof Link.prototype.href}
                className="relative mx-5 text-16px500 p-3 max-laptop:mx-0
                 text-white hover:rounded-md hover:bg-brand-700 font-inter "
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="max-laptop:hidden max-laptop:absolute max-laptop:right-0 flex justify-center items-center gap-x-3 max-laptop:flex-col">
            {socialLinks.map(({ href, icon }, idx) => (
              <Link
                locale={locale}
                key={idx}
                href={href as typeof Link.prototype.href}
                className="relative p-3 hover:bg-brand-700 hover:rounded-full"
              >
                {icon}
              </Link>
            ))}
          </div>
          <div className=" hidden max-laptop:flex items-center  max-laptop:items-start max-laptop:mt-8 ">
            <div className="flex max-laptop:flex-col">
              {navLinks.map(({ id, label, path }) => (
                <Link
                  key={id}
                  href={path as typeof Link.prototype.href}
                  className="relative mx-5 text-16px500 p-3 max-laptop:mx-0
                 text-white hover:rounded-md hover:bg-brand-700 font-inter "
                >
                  {label}
                </Link>
              ))}
            </div>
            <div className="max-laptop:absolute max-laptop:right-0 flex justify-center items-center gap-x-3 max-laptop:flex-col">
              {socialLinks.map(({ href, icon }, idx) => (
                <Link
                  locale={locale}
                  key={idx}
                  href={href as typeof Link.prototype.href}
                  className="relative p-3 hover:bg-brand-700 hover:rounded-full"
                >
                  {icon}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="px-24 max-laptop:p-4  bg-brand-700 py-4">
        <div className="flex max-laptop:flex-col max-laptop:gap-y-3 justify-between text-white text-16px500">
          <p>
            <span className="opacity-[72%]">{t("copyright")}</span> ©2025
          </p>
          <p>
            <span className="opacity-[72%]">{t("designedBy")}</span> AzSoftware
          </p>
        </div>
      </div>
    </section>
  );
};

export default Footer;
