"use client";
import React from "react";
import { SendSVG } from "@public/vectors";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import Input from "@/ui/shared/Input";
import Form from "@/ui/shared/Form";
import Button from "@/ui/shared/Button";
import { ContactUsFormVM } from "./contact_us.form.vm";
import Textarea from "@/ui/shared/Textarea";

const ContactUsForm = () => {
  const { methods, submitHandler, onSubmit, onError, t } = ContactUsFormVM();

  return (
    <Form
      methods={methods}
      className="flex flex-col gap-y-6"
      onSubmit={submitHandler(onSubmit, onError)}
    >
      <Input name="name" placeholder={t("name")} label={t("name")} />
      <div className="flex gap-x-5">
        <Input
          name="phone"
          placeholder={t("phoneNumber")}
          label={t("phoneNumber")}
        />
        <Input
          name="email"
          placeholder={t("writeYourEmail")}
          label={t("writeYourEmail")}
        />
      </div>
      <Textarea name="message" label={t("writeYourMessage")} />
      <Button
        variant={ButtonVariantsEnum.FILLED}
        className="relative group flex items-center gap-x-2 text-18px600 font-inter text-white"
      >
        <div className="flex items-center gap-x-2 transform group-hover:-translate-y-20 transition duration-500 ease-in-out">
          {t("send")}
          <SendSVG />
        </div>
        <div className="absolute flex items-center gap-x-2 transform translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition duration-500 ease-in-out">
          {t("send")}
          <SendSVG />
        </div>
      </Button>
    </Form>
  );
};

export default ContactUsForm;
