import axios from "axios";

interface IEntry {
  matriculation_id: number;
}

export async function activeMatriculation({ matriculation_id }: IEntry) {
  try {
    const { data } = await axios.post("/api/active-matriculation", {
      matriculation_id,
    });
    return data;
  } catch (err) {}
}
