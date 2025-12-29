import Breadcrumbs from "@/ui/components/BreadCrumbs";
import CareersDetailPageContainer from "@/ui/containers/CareersDetailPageContainer";
import { HomeSVG } from "@public/vectors";

export type VacancyDataModel = {
  id: number;
  title: string;
  desc: string;
  location: string;
  locType: string;
  employmentType: string;
  date: string;
  requiredSkills: string[];
  responsibilities: string[];
} | null;
export type CareerItem = {
  id: number;
  title: string;
  category: string;
  location: string;
  company: string;
  locationType: string;
  type: string;
  logo: string;
  postedAt: string;
};
const CareersDetailPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  // @ts-ignore
  const { slug } = params;

  const title = slug
    ? slug
        .replace(/-/g, " ")
        .replace(/\d+$/, "")
        .replace(/\b\w/g, (c: any) => c.toUpperCase())
        .trim()
    : "";
  const crumbs = [
    { id: 1, title: <HomeSVG />, href: "/" },
    { id: 2, title: "Karyera", href: "/careers" },
    { id: 3, title: title, href: "/careers/id" },
  ];
  return (
    <div className="relative top-[103px]">
      <Breadcrumbs crumbs={crumbs} />
      <CareersDetailPageContainer />
    </div>
  );
};

export default CareersDetailPage;
