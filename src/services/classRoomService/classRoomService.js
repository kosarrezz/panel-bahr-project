import http from "../http-service.js/http-service";

export const getClassRoomList = async () => {
  try {
    const response = await http.get("/ClassRoom");
    return response.data;
  } catch (error) {
    return false;
  }
};
export const getClassRoomByIdApi = async (id) => {
  const response = await http.get(`/ClassRoom/${id}`);
  return response.data;
};

export const updateClassRoomApi = async (classRoomData) => {
  const response = await http.put("/ClassRoom", classRoomData);
  return response.data;
};
export const createClassRoomApi = async (classRoomData) => {
  try {
    const response = await http.post("/ClassRoom", classRoomData);
    return response.data;
  } catch (error) {
    throw error;
  }
};