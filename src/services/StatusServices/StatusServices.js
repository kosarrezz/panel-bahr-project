import http from "../http-service.js/http-service";
export const getStatusListApi = async () => {
  try {
    const res = await http.get("/Status");
    return res.data;
  } catch (error) {
    throw error;
  }
};
export const addStatusApi = async (statusData) => {
  const response = await http.post("/Status", statusData);
  return response.data;
};
export const updateStatusApi = async (statusData) => {
  const response = await http.put("/Status", statusData);
  return response.data;
};
