import http from "../http-service.js/http-service";

export const getBuildingListApi = async () => {
  try {
    const response = await http.get("/Building");
    return response.data;
  } catch (error) {
    return false;
  }
};

export const createBuildingApi = async (data) => {
  try {
    const response = await http.post("/Building", data);
    return response.data;
  } catch (error) {
    return false;
  }
};

export const updateBuildingApi = async (data) => {
  try {
    const response = await http.put("/Building", data);
    return response.data;
  } catch (error) {
    return false;
  }
};

export const getBuildingByIdApi = async (id) => {
  try {
    const response = await http.get(`/Building/${id}`);
    return response.data;
  } catch (error) {
    console.error("getBuildingByIdApi error:", error);
    throw error;
  }
};

export const activeAndDeactiveBuildingApi = async (activeData) => {
  try {
    const response = await http.put("/Building/Active", activeData);
    return response.data;
  } catch (error) {
    throw error;
  }
};
