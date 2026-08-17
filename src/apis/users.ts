import { api } from ".";

export const getAllUsersApi = (payload: any, { page, perPage }: any) => {
  const config = {
    params: {
      page,
      perPage,
      ...(payload || {}),
    },
  };
  return api.get("/users", config);
};

export const getUserApi = (id: number) => {
  return api.get("/users/" + id);
};

export const addUserApi = (data: any) => {
  return api.post("/users", data);
};

export const editUserApi = (id: number, data: any) => {
  return api.patch("/users/" + id, data);
};

export const deleteUserApi = (id: any) => {
  return api.delete("/users/" + id);
};
