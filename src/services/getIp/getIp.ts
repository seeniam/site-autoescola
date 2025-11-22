import axios from "axios";

interface IResponse {
  ip: string;
}
export async function getIp() {
  try {
    const { data } = await axios.get<IResponse>(
      "https://api.ipify.org?format=json"
    );

    return data;
  } catch (error) {
    console.error("Error fetching IP address:", error);
    throw error;
  }
}
