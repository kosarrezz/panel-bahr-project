import http from "../http-service.js/http-service";

export const getAdminNewsList = async () => {
  try {
    const response = await http.get("/News/GetAdminNewsList");
    return response.data;
  } catch (error) {
    console.error("Error fetching news list:", error);
    return null;
  }
};

export const getAdminNewsComments = async () => {
  const response = await http.get("/News/GetAdminNewsComments");
  return response.data;
};
