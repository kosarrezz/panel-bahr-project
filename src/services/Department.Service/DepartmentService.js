import http from "../http-service.js/http-service";

export const getDepartments = async () => {
  const response = await http.get("/Department");
  return response.data;
};
export const getDepartmentById = async (id) => {
  const response = await http.get(`/Department/${id}`);
  return response.data;
};

export const updateDepartment = async (data) => {
  const response = await http.put("/Department", data);
  return response.data;
};
export const addDepartment = async (payload) => {
  const res = await http.post("/Department", payload);
  return res.data;
};

