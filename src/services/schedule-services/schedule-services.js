import http from "../http-service.js/http-service";

export const getAdminSchedulesApi = async (params = {}) => {
  const response = await http.get("/Schedual/GetAdminScheduals", {
    params: {
      startDate: params.startDate,
      endDate: params.endDate,
      courseId: params.courseId,
    },
  });
  return response.data;
};

export const addSingleScheduleApi = async (currentCursId, data) => {
  return await http.post(
    `/Schedual/AddSchedualSingle?currentCursId=${currentCursId}`,
    data,
  );
};

export const getSessionHomeWorkApi = async (sessionId) => {
  const response = await http.get("/Session/GetSessionHomeWork", {
    params: { SessionId: sessionId },
  });
  return response.data;
};
