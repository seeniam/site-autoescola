import { createClient } from "@/prismic/prismicClient";

export async function getCourses() {
  const client = createClient();
  const data = await client.getSingle("cursos");
  return data.data;
}
