import { api } from "../api";

interface IChallengeRequest {
  trans_id: string;
  company_id: number;
}

export async function FindThreeDsTranscation({
  trans_id,
  company_id,
}: IChallengeRequest) {
  try {
    const { data } = await api.post("/api/find-threeds-transaction", {
      trans_id,
      company_id,
    });
    return data.threeDs;
  } catch (err: any) {
    console.error(err);
    return err.response.data;
  }
}
