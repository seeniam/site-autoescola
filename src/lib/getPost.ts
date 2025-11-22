import { createClient } from "@/prismic/prismicClient";

export async function getPost(id: string) {
  const client = createClient();
  const settings = await client.getByUID("posts", id);
  return settings;
}
