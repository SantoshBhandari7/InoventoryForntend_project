import api from ".";

export const getProduct = async () => {
  try {
    const response = await api.get("/products");
    return response.data;
  } catch (error: any) {
    throw error?.response.data;
  }
};
