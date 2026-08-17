import { api } from ".";

export const loginApi = (data: any) => {
  return api.post("/auth/login", data);
};
