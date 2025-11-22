import { api } from "../api";

interface IEntry {
  number: string;
  holder_name: string;
  exp_month: string;
  exp_year: string;
  cvv: string;
  label: string;
}

export async function createCardToken({
  cvv,
  exp_month,
  exp_year,
  holder_name,
  label,
  number,
}: IEntry) {
  try {
    const payload = {
      card: {
        cvv,
        exp_month,
        exp_year,
        holder_name,
        label,
        number,
      },
    };

    const { data } = await api.post("/api/card-token", payload);

    return data.data;
  } catch (err: any) {
    console.error(err);
    return err.response.data;
  }
}
