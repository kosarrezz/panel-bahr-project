import http from "../http-service.js/http-service";

export const getcourseLevel = async () => {
  const response = await http.get(`/CourseLevel/GetAllCourseLevel`);
  return response.data;
};
export const createCourseLevel = async (courseLevelData) => {
  const response = await http.post(  "/CourseLevel", courseLevelData );

  return response;
};
