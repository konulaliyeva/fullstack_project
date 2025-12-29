import { AuthModel } from "../models/user.model";

export type AuthRespositoryType = {
  auth(body: AuthModel): Promise<unknown>;
};
