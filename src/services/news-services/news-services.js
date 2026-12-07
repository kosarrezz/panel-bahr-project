import http from "../http-service.js/http-service";

export const getNewsListApi = async (params) => {
  const response = await http.get("/News", { params });
  return response.data;
};

export const activeAndDeactiveNewsApi = async ({ Active, Id }) => {
  const formData = new FormData();
  formData.append("Active", String(Active));
  formData.append("Id", Id);

  const response = await http.put("/News/ActiveDeactiveNews", formData);

  return response.data;
};

export const createNewsApi = async (formData) => {
  const response = await http.post("/News/CreateNews", formData);
  return response.data;
};

export const getNewsCategoryListApi = async () => {
  const response = await http.get("/News/GetListNewsCategory");
  return response.data;
};

export const updateNewsApi = async (formData) => {
  const response = await http.put("/News/UpdateNews", formData);
  return response.data;
};
