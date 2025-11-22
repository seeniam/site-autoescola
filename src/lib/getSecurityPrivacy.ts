import { createClient } from "@/prismic/prismicClient";
export async function getSecurityPrivacy() {
  const client = createClient();
  const data = await client.getSingle(
    "politica_de_seguranca_da_informacao_e_privacidade"
  );
  return data;
}
