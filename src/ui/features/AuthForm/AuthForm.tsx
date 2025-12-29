"use client";

import Button from "@/ui/shared/Button";
import Form from "@/ui/shared/Form";
import Input from "@/ui/shared/Input";
import AuthFormVM from "./AuthFormVM";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";

const AuthForm = () => {
  const { methods, submitHandler, useAuth } = AuthFormVM();

  return (
    <Form
      methods={methods}
      onSubmit={submitHandler}
      className="flex flex-col gap-y-4 p-10 w-[500px] border border-gray-100 rounded-xl"
    >
      <h1 className="text-24px600 text-gray-600 text-center pb-4">
        Admin panelə daxil olun
      </h1>
      <div className="flex flex-col gap-y-4">
        <Input
          name="username"
          placeholder="İstifadəçi"
          className="h-14 w-1/3"
        />
        <Input name="password" placeholder="Şifrə" className="h-14 w-1/3" />
      </div>
      <Button isLoading={useAuth.isPending} variant={ButtonVariantsEnum.FILLED}>
        Daxil ol
      </Button>
    </Form>
  );
};

export default AuthForm;
