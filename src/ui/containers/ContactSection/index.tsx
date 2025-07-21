import ContactUsForm from "@/ui/features/ContactUsForm";
import { getTranslations } from "next-intl/server";
import React from "react";

const ContactSection = async () => {
  const t = await getTranslations("ContactPage");
  const ts = await getTranslations("ScrollSections");

  const contactInfo = [
    {
      title: t("phone"),
      detail: (
        <div>
          <p>+994 12 345 67 89</p>
          <p>+994 98 765 43 21</p>
        </div>
      ),
    },
    {
      title: t("email"),
      detail: "info@onesolution.az",
    },
    {
      title: t("office"),
      detail: t("address"),
    },
  ];
  // const socialLinks = [
  //   {
  //     name: "Linkedin",
  //     href: " https://www.linkedin.com/company/aztelco-group-llc/",
  //     icon: <LinkedinSVG />,
  //   },
  // ];

  return (
    <section
      id={ts("contact")}
      className="py-24 px-18 max-tablet:p-4 max-tablet:mt-24"
    >
      <div className="flex flex-col  justify-between items-center pb-16 max-desktop:pb-16 gap-4">
        <div className="max-desktop:text-48px700 text-60px700 max-tablet:text-40px700 text-center">
          <p> {t("title.main")}</p>
          <p> {t("title.sub")}</p>
        </div>
        <p className="max-desktop:text-18px500 max-tablet:text-16px500 text-18px500 text-gray-600 font-inter w-1/3 text-center max-desktop:w-full max-tablet:text-center">
          {t("description")}
        </p>
      </div>
      <div className="flex max-desktop:flex-col items-start gap-x-12 z-1">
        <div className="bg-white w-full ">
          <ContactUsForm />
        </div>

        <div className="relative w-full bg-brand-800 py-8 px-10 rounded-[28px] max-desktop:mt-12 max-tablet:mb-24">
          <div className="flex max-desktop:flex-col justify-between">
            <div className="flex flex-col">
              <div>
                {contactInfo.map((item, index) => (
                  <div
                    key={index}
                    className=" text-white rounded-full flex flex-col "
                  >
                    <div className="text-brand-300 text-16px500">
                      {item.title}
                    </div>
                    <div className="text-white text-20px500 w-4/5 pb-6">
                      {item.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl overflow-hidden max-desktop:h-[296px] min-desktop:min-w-[296px]">
              <iframe
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                src="https://maps.google.com/maps?q=Bak%C4%B1%2C+Heyd%C9%99r+%C6%8Fliyev+pr.+152%2C+AZ1029%2C+%C3%87inar+Plaza&output=embed"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
