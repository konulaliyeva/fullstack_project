import { AuthModel } from "../models/user.model";
import AuthRepository from "../repository";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useAuthApi = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: AuthModel) => {
      return await AuthRepository.auth(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({});
    },
  });
};
