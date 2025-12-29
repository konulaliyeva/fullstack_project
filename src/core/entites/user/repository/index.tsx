import { AuthReqDTO } from "../req_dto/auth.req.dto";
import { authService } from "../services/auth.service";
import { AuthRespositoryType } from "./auth.repository.type";

const AuthRepository: AuthRespositoryType = {
  async auth(body) {
    return await authService(body as AuthReqDTO);
  },
};

export default AuthRepository;
