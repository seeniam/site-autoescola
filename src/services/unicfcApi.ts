import axios from "axios";

export const unicfcApi = axios.create({
  baseURL: "https://unicfcead.com.br",
});
