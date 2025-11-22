import { convertObjectToBase64 } from "@/utils/convertObjectToBase64";
import { api } from "../api";
import { unicfcpagApi } from "../unicfcpagApi";

interface IChallengeRequest {
  url: string;
  threeDSMethodNotificationURL: string;
  threeDSServerTransID: string;
}

export async function InitThreeDs({
  url,
  threeDSMethodNotificationURL,
  threeDSServerTransID,
}: IChallengeRequest) {
  try {
    const payloadBase64 = convertObjectToBase64({
      threeDSMethodNotificationURL,
      threeDSServerTransID,
    });
    const { data } = await api.post(
      url,
      new URLSearchParams({
        threeDSMethodData: payloadBase64,
      }).toString(),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    return data;
  } catch (err: any) {
    console.error(err);
    return err;
  }
}
