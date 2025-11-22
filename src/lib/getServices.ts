import { createClient } from "@/prismic/prismicClient";

export async function getServices() {
  const client = createClient();
  const data = await client.getSingle("servicos");
  return data.data;
}
