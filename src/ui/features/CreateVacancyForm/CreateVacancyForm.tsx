"use client";
import React from "react";
import { SendSVG } from "@public/vectors";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import Input from "@/ui/shared/Input";
import Form from "@/ui/shared/Form";
import Button from "@/ui/shared/Button";
import { CreateVacancyFormVM } from "./CreateVacancyFormVm";
import Select from "@/ui/shared/Select";
import dynamic from "next/dynamic";
// dynamic import, server-side render olmadan
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: true });
import "react-quill-new/dist/quill.snow.css";
import { default as jobTypes } from "./jobTypes.json";
import { default as employmentTypes } from "./employmentTypes.json";
import { Controller } from "react-hook-form";
import DatePicker from "@/ui/shared/DatePicker";
console.log("jobTypes", jobTypes);
const CreateVacancyForm = () => {
  const { methods, submitHandler, onSubmit, onError, createVacancy } =
    CreateVacancyFormVM();

  return (
    <Form
      methods={methods}
      onSubmit={submitHandler(onSubmit, onError)}
      className="flex flex-col gap-y-5 font-inte border border-gray-100 p-10 rounded-xl"
    >
      <h1 className="text-24px600">Yeni vakansiya formu</h1>
      <Input
        name="title"
        placeholder="Vakansiyanın adı"
        label="Vakansiyanın adı"
      />
      <Input
        name="jobDescription"
        placeholder="Vakansiyanın təsviri"
        label="Vakansiyanın təsviri"
      />
      <div className="flex gap-x-2 items-center">
        <Input name="location" placeholder="Şəhər, ölkə" label="Ünvan" />
        <div className="flex gap-3 w-full">
          <Controller
            control={methods.control}
            name="createdDate"
            render={({ field: { value, onChange } }) => (
              <DatePicker
                className="w-[250px]"
                value={value ?? null}
                setValue={(val: any) => {
                  onChange(val);
                }}
                placeholder="Vakansiyanin tarixi..."
              />
            )}
          />
        </div>
      </div>
      <div className="flex gap-x-2 items-center">
        <Select
          name="employmentType"
          data={employmentTypes || []}
          label="Ştat"
        />
        <Select name="jobType" data={jobTypes || []} label="İşləmə növü" />
      </div>

      <div className="flex flex-col gap-y-3">
        <h1 className="text-18px600">Vəzifə öhdəlikləri</h1>
        <Controller
          control={methods.control}
          name="responsibilites"
          render={({ field: { value, onChange } }) => (
            <ReactQuill
              theme="snow"
              value={value}
              onChange={(val) => onChange(val)}
            />
          )}
        />
      </div>
      <div className="pb-6 flex flex-col gap-y-3">
        <h1 className="text-18px600">Tələb Olunan Bilik və Bacarıqlar</h1>
        <Controller
          control={methods.control}
          name="requiredSkills"
          render={({ field: { value, onChange } }) => (
            <ReactQuill
              theme="snow"
              value={value}
              onChange={(val) => onChange(val)}
            />
          )}
        />
      </div>
      <Button
        isLoading={createVacancy.isPending}
        variant={ButtonVariantsEnum.FILLED}
        className="relative group flex items-center gap-x-2 mt-2"
      >
        <div className="flex items-center gap-x-2 transform group-hover:-translate-y-20 transition duration-500 ease-in-out">
          Göndər
          <SendSVG />
        </div>
        <div className="absolute flex items-center gap-x-2 transform translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition duration-500 ease-in-out">
          Göndər
          <SendSVG />
        </div>
      </Button>
    </Form>
  );
};

export default CreateVacancyForm;
