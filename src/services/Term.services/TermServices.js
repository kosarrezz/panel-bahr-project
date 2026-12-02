import http from "../http-service.js/http-service";


export const getTerm = async () => {
  const response = await http.get("/Term");
  return response.data;
};
export const updateTerm = async (termData) => {
  const response = await http.put("/Term", termData);
  return response.data;
};
export const getTermById = async (id) => {
  const response = await http.get(`/Term/${id}`);
  return response.data;
};
export const AddTerms = async (data) => {
  try {
    const res = await http.post("/Term", data);
    return res.data;
  } catch (error) {
    return false;
  }
};
