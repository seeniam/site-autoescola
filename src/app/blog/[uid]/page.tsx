// app/blog/[uid]/page.tsx

import { PrismicRichText } from "@prismicio/react";
import { AsidePost } from "@/components/AsidePost/AsidePost";
import { Footer } from "@/sections/Footer/Footer";
import { Nav } from "@/components/Nav";
import { ScrollToTop } from "@/components/ScrollToTop";
import { getSettings } from "@/lib/getSettings";
import { getPost } from "@/lib/getPost";
import { getPosts } from "@/lib/getPosts";
import { Cta } from "@/sections/Home/Cta";
import { getServices } from "@/lib/getServices";
import type { ResolvingMetadata } from "next";
import { NextImagePrismic } from "@/components/NextImagePrismic";
import { FixedWhatsAppButton } from "@/components/FixedWhatsAppButton";

export const revalidate = 60; // segundos (atualiza a cada minuto)

type Props = {
  params: Promise<{ uid: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateStaticParams() {
  const posts = await getPosts();

  return posts.map((post: any) => ({
    uid: post.uid,
  }));
}

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
) {
  const { uid } = await params;
  const post = await getPost(uid);

  return {
    title: post.data.titulo,
    description: post.data.descricaoprevia || post.data.titulo,
    openGraph: {
      images: [post.data.imagem.url],
    },
  };
}

export default async function BlogPostPage({ params }: any) {
  const post = await getPost(params.uid);
  const posts = await getPosts();
  const settings = await getSettings();
  const services = await getServices();
  const lastPosts = posts.filter((item) => item.uid !== post.uid).slice(0, 5);

  return (
    <div
      style={{
        ["--icones" as any]: settings.cor_do_icone || "#FEBA00",
        ["--fundo-whatsapp" as any]:
          settings.cor_de_botao_whatsapp || "#4CAF50",
        ["--texto-whatsapp" as any]:
          settings.cor_de_texto_do_botao_whatsapp || "#fffff",
        ["--primary-color" as any]: settings.cor_primaria || "#00000",
        ["--primary-text-color" as any]:
          settings.cor_de_texto_dos_botoes_primarios || "#fffff",
        ["--fundo-navbar" as any]: settings.navbar_cor_de_fundo || "#00000",
        ["--texto-navbar" as any]: settings.navbar_cor_do_texto || "#fffff",
        ["--fundo-cabecalho" as any]:
          settings.cor_de_fundo_cabecalho || "#fffff",
        ["--texto-cabecalho" as any]:
          settings.cor_de_texto_cabecalho || "#00000",
        ["--texto-navbar" as any]: settings.navbar_cor_do_texto || "#fffff",
        ["--fundo-rodape" as any]: settings.cor_de_fundo_rodape || "#00000",
        ["--texto-rodape" as any]: settings.cor_de_texto_rodape || "#fffff",
        ["--cor-fundo-botao-agendar" as any]:
          settings.cor_de_fundo_do_botao_agendamento || "#fffff",
        ["--cor-texto-botao-agendar" as any]:
          settings.cor_de_texto_do_botao_agendamento || "#fffff",
      }}
      className="min-h-screen"
    >
      <main className="">
        <FixedWhatsAppButton number={settings.numero_de_whatsapp as string} />
        {/* Header responsivo */}
        <Nav {...settings} servicos={services} />

        {/* Conteúdo */}
        <section className="container p-2 max-w-[1280px] flex lg:flex-row flex-col gap-5 lg:gap-20 md:mt-section_sm">
          <div className="lg:max-w-[70%] w-full">
            <NextImagePrismic
              image={post.data.imagem}
              className="w-full object-cover h-[400px] rounded-md"
            />

            <div className="my-5">
              <time
                dateTime={post.last_publication_date}
                className="text-xs z-20"
              >
                {new Date(post.last_publication_date).toLocaleDateString(
                  "pt-BR"
                )}
              </time>
              <div className="flex gap-2">
                {post.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="bg-gray-900 text-white text-xs px-2 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl text-title font-semibold mt-10">
                {post.data.titulo}
              </h1>
            </div>

            {Boolean(post.data.conteudo) && (
              <PrismicRichText field={post.data.conteudo} />
            )}
          </div>

          <aside className="w-full lg:max-w-[30%] lg:py-10 flex flex-col gap-3">
            <div className="h-[1px] w-full bg-gray-200 md:hidden"></div>
            <strong className="text-gray-900 text-2xl block mt-5 md:mt-0">
              {lastPosts.length > 0
                ? "Últimas postagens"
                : "Nenhuma outra postagem recente"}
            </strong>
            {lastPosts.map((post: any) => (
              <AsidePost
                key={post.uid}
                image={post.data.imagem.url}
                alt={post.data.imagem.alt}
                title={post.data.titulo}
                date={post.last_publication_date}
                url={`/blog/${post.uid}`}
                tags={post.tags}
              />
            ))}
          </aside>
        </section>

        {/* Scroll to top (mantido como client) */}
        <ScrollToTop />

        <Cta
          {...settings}
          title="Peça agora sua proposta personalizada"
          subTitle="Fale com a nossa equipe e faça um orçamento sem compromisso"
        />
      </main>
      <Footer {...settings} />
    </div>
  );
}
