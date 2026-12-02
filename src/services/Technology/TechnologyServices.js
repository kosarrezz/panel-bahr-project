import http from "../http-service.js/http-service";


export const getTechnologies  = async () => {
  const response = await http.get("/Technology");
  return response.data;
};
export const updateTechnologies = async (technologyData ) => {
  const response = await http.put("/Technology", technologyData );
  return response.data;
};
export const AddTechnologys = async (data) => {
  try {
    const res = await http.post("/Technology", data);
    return res.data;
  } catch (error) {
    return false;
  }
};
