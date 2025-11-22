import { api } from "../api";

interface IChallengeRequest {
  url: string;
  creq: string;
}

export async function AuthenticateThreeDsChallenge({
  url,
  creq,
}: IChallengeRequest) {
  try {
    const { data } = await api.post(
      url,
      new URLSearchParams({
        creq: creq,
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
    return err.response.data;
  }
}
