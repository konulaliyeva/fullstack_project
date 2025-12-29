"use client";

import { useAuthApi } from "@/core/entites/user/api/useAuth.api";
import { AuthModel } from "@/core/entites/user/models/user.model";
import { loginSchema } from "@/core/entites/user/schemas/authLoginSchema";
import { toastNotification } from "@/core/utils/toastNotification";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

export default function AuthFormVM() {
  const methods = useForm({
    resolver: zodResolver(loginSchema),
  });
  const useAuth = useAuthApi();
  const router = useRouter();
  const onSubmit = (data: AuthModel) => {
    useAuth.mutate(data, {
      onSuccess: () => {
        router.push("/dashboard");
      },
      onError: (error) => {
        toastNotification("error", (error as any).response?.data.Detail!);
      },
    });
  };

  const submitHandler = methods.handleSubmit(onSubmit);

  return {
    methods,
    submitHandler,
    useAuth,
  };
}
