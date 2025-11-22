import { createClient } from "@/prismic/prismicClient";

export async function getCoursesPageConfig() {
  const client = createClient();
  const data = await client.getSingle("pagina_de_cursos");
  return data.data;
}
