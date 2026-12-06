import http from "../http-service.js/http-service";

export const getCourseCommentManagementApi = async (params) => {
  const response = await http.get("/Course/CommentManagment", { params });
  return response.data;
};

export const acceptCourseCommentApi = async (commentCourseId) => {
  const response = await http.post(
    `/Course/AcceptCourseComment?CommentCourseId=${commentCourseId}`,
  );
  return response.data;
};
export const deleteCourseCommentApi = async (commentId) => {
  const response = await http.delete(
    `/Course/DeleteCourseComment?CourseCommandId=${commentId}`,
  );
  return response.data;
};
export const addReplyCourseCommentApi = async (formData) => {
  const response = await http.post("/Course/AddReplyCourseComment", formData);
  return response.data;
};
export const getCourseReplyCommentsAPI = async (courseId, commentId) => {
  const response = await http.get(
    `/Course/GetCourseReplyCommnets/${courseId}/${commentId}`,
  );
  return response.data;
};
