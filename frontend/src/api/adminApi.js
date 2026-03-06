import api from "./axiosInstance";

export const getUsersApi = () => api.get("/admin/users");
export const updateUserRoleApi = (id, payload) => api.put(`/admin/users/${id}/role`, payload);
