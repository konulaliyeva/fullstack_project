import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

const DesktopNav = async () => {
  const t = await getTranslations("HomePage");

  //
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
    {
      id: 1,
      label: t("navigation.services"),
      path: "/#services",
    },
    { id: 2, label: t("navigation.about"), path: "/#about" },

    { id: 3, label: t("navigation.partners"), path: "/#partners" },
    { id: 4, label: t("navigation.career"), path: "/careers" },
  ];

  return (
    <>
      {navLinks.map(({ id, label, path }) => (
        <Link
          key={id}
          href={path as typeof Link.prototype.href}
          className="relative text-16px500 p-2 
          hover:rounded-md text-black  hover:bg-gray-100 font-inter transition-all duration-300 ease-in-out transform"
        >
          {label}
        </Link>
      ))}
    </>
  );
};

export default DesktopNav;
