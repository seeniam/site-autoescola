import { unitegpagBaseURL } from "@/core/unitegpagBaseURL";
import axios from "axios";

export const unicfcpagApi = axios.create({
  baseURL: unitegpagBaseURL,
});
