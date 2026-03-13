import axios from "axios";

export const axiosApi = axios.create({
  baseURL: "localhost:8000",
})