import { unicfcpagApi } from "../unicfcpagApi";

interface IEntry {
  name: string;
  cpf: string;
}
export async function checkMatriculationValid({ name, cpf }: IEntry) {
  try {
    if (!name || !cpf) throw new Error("Envie todos os campos: 'name' e 'cpf'");

    const { data } = await unicfcpagApi.post("/api/active-matriculation", {
      name,
      cpf,
    });

    return data;
  } catch (err) {}
}
