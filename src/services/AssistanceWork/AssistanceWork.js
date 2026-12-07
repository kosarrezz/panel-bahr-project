import http from "../http-service.js/http-service";
export const getAssistanceWorkListApi = async () => {
  const response = await http.get("/AssistanceWork");
  return response.data;
};

export const getAssistanceWorkByIdApi = async (id) => {
  const response = await http.get(`/AssistanceWork/${id}`);
  return response.data;
};

export const createAssistanceWorkApi = async (data) => {
  const response = await http.post("/AssistanceWork", data);
  return response.data;
};

export const updateAssistanceWorkApi = async (data) => {
  const response = await http.put("/AssistanceWork", data);
  return response.data;
};
