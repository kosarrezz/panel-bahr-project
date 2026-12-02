import http from "../http-service.js/http-service";

export const getCourseAssistanceApi = async () => {
  const response = await http.get(`/CourseAssistance`);
  return response.data;
};

export const getCourseAssistanceByIdApi = async (id) => {
  const response = await http.get(`/CourseAssistance/${id}`);
  return response.data;
};

export const updateCourseAssistanceApi = async (data) => {
  const response = await http.put(`/CourseAssistance`, data);
  return response.data;
};
export const createCourseAssistanceApi = async (courseAssistanceData) => {
  const response = await http.post(  "/CourseAssistance", courseAssistanceData );

  return response;
};
