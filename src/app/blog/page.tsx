import { FixedWhatsAppButton } from "@/components/FixedWhatsAppButton";
import { HighlightPost } from "@/components/HighlightPost/HightLightPost";
import { Nav } from "@/components/Nav";
import { PostCard } from "@/components/PostCard/PostCard";
import { getPosts } from "@/lib/getPosts";
import { getServices } from "@/lib/getServices";
import { getSettings } from "@/lib/getSettings";
import { Footer } from "@/sections/Footer/Footer";

export const revalidate = 60; // segundos (atualiza a cada minuto)

export default async function Page() {
  const settings = await getSettings();
  const posts = await getPosts();
  const services = await getServices();

  return (
    <main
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
      className="bg-slate-100 min-h-screen"
    >
      <div className="">
        <FixedWhatsAppButton number={settings.numero_de_whatsapp as string} />
        <Nav {...settings} servicos={services} />

        <section className="text-center my-5 mt-section_sm p-2">
          <h1 className="text-4xl font-semibold mb-2">Blog</h1>
          <p>Veja as nossas postagens sobre o mundo de trânsito</p>
        </section>

        <section className="container p-2 flex lg:flex-row flex-col gap-10 md:mt-20">
          <div className="lg:max-w-full flex-1">
            {Boolean(posts?.length) && (
              <HighlightPost
                image={posts[0].data.imagem.url || "/image-fallback.svg"}
                alt={posts[0].data.imagem.alt || ""}
                title={posts[0].data.titulo || "Post sem título"}
                date={posts[0].last_publication_date}
                previewDescription={
                  posts[0].data.descricaoprevia || "Post sem descrição"
                }
                url={`/blog/${posts[0].uid}` || "#"}
                tags={posts[0].tags}
              />
            )}
          </div>

          <div className="p-0 lg:max-w-[30%] flex-1 w-full gap-7 flex flex-col">
            {Boolean(posts?.length) &&
              posts
                .filter((post) => post.uid !== posts[0].uid)
                ?.map((post) => (
                  <PostCard
                    key={post.uid}
                    image={post.data.imagem.url || "/image-fallback.svg"}
                    alt={post.data.imagem.alt || "imagem"}
                    title={post.data.titulo || "Post sem título"}
                    date={post.last_publication_date}
                    previewDescription={
                      post.data.descricaoprevia || "Post sem descrição"
                    }
                    url={`/blog/${post.uid}` || "#"}
                    tags={post.tags}
                  />
                ))}
          </div>
        </section>
      </div>

      <Footer {...settings} />
    </main>
  );
}
