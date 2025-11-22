import { createClient } from "@/prismic/prismicClient";

export async function getPrivacyPolicy() {
  const client = createClient();
  const data = await client.getSingle("politica_de_privacidade");
  return data;
}
