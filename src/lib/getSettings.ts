import { createClient } from "@/prismic/prismicClient";

export async function getSettings() {
  const client = createClient();
  const settings = await client.getSingle("configuracoes_do_site");
  return settings.data;
}
