import axiosInstance from "@/core/lib/axios.config";
import { endpoints } from "@/data/utils/endpoints";
import { AuthReqDTO } from "../req_dto/auth.req.dto";

export const authService = async (body: AuthReqDTO) => {
  const res = await axiosInstance.post(endpoints.auth(), body);
  return res.data;
};
