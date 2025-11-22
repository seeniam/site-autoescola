import { createClient } from "@/prismic/prismicClient";
export async function getUseTerms() {
  const client = createClient();
  const data = await client.getSingle("termos_de_uso");
  return data;
}
