import { createClient } from "@/prismic/prismicClient";

export async function getPageMatricula() {
  const client = createClient();
  const data = await client.getSingle("pagina_de_matricula");
  return data.data;
}
