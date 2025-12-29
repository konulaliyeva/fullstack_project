"use client";

import { useGetVacanciesApi } from "@/core/entites/vacancy/api/vacancy.api";
import { GetAllVacanciesModel } from "@/core/entites/vacancy/models/vacancy.model";
import CareerCard from "@/ui/components/CareerCard";
import Loading from "@/ui/shared/Loading";

const ClientComponent = () => {
  const { data: careers, isPending } = useGetVacanciesApi();
  console.log("careers", careers);

  return (
    <>
      {isPending ? (
        <Loading />
      ) : (
        <div className="grid grid-cols-4 max-mobile:grid-cols-1 max-tablet:grid-cols-1 max-laptop:grid-cols-2 gap-6 max-desktop:mb-32">
          {
            // @ts-ignore
            careers?.data.map((job: GetAllVacanciesModel) => (
              <CareerCard
                key={job.id}
                id={job.id}
                title={job.title}
                location={job.location}
              />
            ))
          }
        </div>
      )}
    </>
  );
};

export default ClientComponent;
