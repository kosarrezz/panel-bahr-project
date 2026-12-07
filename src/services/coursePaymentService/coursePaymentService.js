import http from "../http-service.js/http-service";

export const getCoursePaymentAdminsAndTeachersApi = async (courseId) => {
  try {
    const response = await http.get("/CoursePayment", {
      params: {
        CourseId: courseId,
      },
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};
