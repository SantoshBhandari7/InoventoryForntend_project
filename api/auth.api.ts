import { TLogin, TSignUp } from "@/types/auth.types";
import api from ".";

export const login = async (data: TLogin) => {
  try {
    const response = await api.post("/auth/login", data);
    return response.data;
  } catch (error: any) {
    throw error?.response?.data;
  }
};

export const signUp = async (data: TSignUp) => {
  try {
    const response = await api.post("/auth/register", data);
    return response.data;
  } catch (error: any) {
    throw error?.response?.data;
  }
};
