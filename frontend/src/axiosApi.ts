import axios from "axios";
import {URL_DEFAULT} from "./constants.ts";

export const axiosApi = axios.create({
  baseURL: URL_DEFAULT,
})