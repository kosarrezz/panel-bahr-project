import http from "../http-service.js/http-service";

export const getDashboardReportApi = async () => {
  try {
    const response = await http.get("/Report/DashboardReport");
    return response.data;
  } catch (error) {
    throw error;
  }
};
