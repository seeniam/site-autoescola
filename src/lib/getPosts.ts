import { createClient } from "@/prismic/prismicClient";

export async function getPosts() {
  const client = createClient();
  const data = await client.getAllByType("posts");
  return data;
}
