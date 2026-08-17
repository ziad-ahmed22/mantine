import { api } from ".";

export const getAllRolesApi = (payload: any, { page, perPage }: any) => {
  const config = {
    params: {
      page,
      perPage,
      ...(payload || {}),
    },
  };
  return api.get("/roles", config);
};

export const getRoleApi = (id: number) => {
  return api.get("/roles/" + id);
};

export const addRoleApi = (data: any) => {
  return api.post("/roles", data);
};

export const editRoleApi = (id: number, data: any) => {
  return api.patch("/roles/" + id, data);
};

export const deleteRoleApi = (id: any) => {
  return api.delete("/roles/" + id);
};

export const getAllPermissionsApi = (payload: any, { page, perPage }: any) => {
  const config = {
    params: {
      page,
      perPage,
      ...(payload || {}),
    },
  };
  return api.get("/permissions", config);
};
