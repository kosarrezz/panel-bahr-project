import http from "../http-service.js/http-service";

export const getCourseGroupsApi = async (params) => {
  try {
    const response = await http.get("/CourseGroup", { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const createCourseGroupApi = (data) => {
  return http.post("/CourseGroup", data);
};
export const updateCourseGroupApi = async (data) => {
  try {
    const response = await http.put("/CourseGroup", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};
