import { getPrivacyPolicy } from "@/lib/getPrivacyPolicy";
import { PrismicRichText } from "@prismicio/react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Heading } from "@/components/Heading/Heading";
import { getSecurityPrivacy } from "@/lib/getSecurityPrivacy";

const richTextComponents = {
  heading1: ({ children }: any) => (
    <Heading
      as="h2"
      size="3xl"
      className="mb-10 mt-12 text-center first:mt-0 last:mb-0"
    >
      {children}
    </Heading>
  ),
  heading2: ({ children }: any) => (
    <Heading as="h3" size="2xl" className="mb-3 last:mb-0">
      {children}
    </Heading>
  ),
  heading3: ({ children }: any) => (
    <Heading as="h4" size="xl" className="mb-3 last:mb-0">
      {children}
    </Heading>
  ),
  paragraph: ({ children }: any) => (
    <p className="mb-4 last:mb-0">{children}</p>
  ),
  // ...adicione outros componentes se necessário
};

export default async function Page() {
  const data = await getSecurityPrivacy();

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100">
      <section className="p-8 bg-white rounded-lg shadow-lg max-w-3xl text-gray-800">
        <PrismicRichText
          field={data.data.conteudo}
          components={richTextComponents}
        />

        <p className="text-center mt-8">
          Última data de atualização:{" "}
          {format(
            new Date(data.last_publication_date),
            "dd 'de' MMMM 'de' yyyy",
            {
              locale: ptBR,
            }
          )}
        </p>
      </section>
    </main>
  );
}
