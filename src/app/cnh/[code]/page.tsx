import { Fallback } from "@/components/Fallback";
import { FixedWhatsAppButton } from "@/components/FixedWhatsAppButton";
import { Nav } from "@/components/Nav";
import { getServices } from "@/lib/getServices";
import { getSettings } from "@/lib/getSettings";
import { Footer } from "@/sections/Footer/Footer";
import { isDarkColor } from "@/utils/isDarkColor";
import { CnhCourse } from "@/Views/CnhCourse";
import { CourseNotFound } from "@/Views/CourseNotFound";

type Props = {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export const revalidate = 60; // segundos (atualiza a cada minuto)

export default async function Page({ params }: Props) {
  const settings = await getSettings();

  const { code } = await params;

  if (!code) {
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
          ["--fundo-rodape" as any]: settings.cor_de_fundo_rodape || "#00000",
          ["--texto-rodape" as any]: settings.cor_de_texto_rodape || "#fffff",
          ["--cor-fundo-botao-agendar" as any]:
            settings.cor_de_fundo_do_botao_agendamento || "#fffff",
          ["--cor-texto-botao-agendar" as any]:
            settings.cor_de_texto_do_botao_agendamento || "#fffff",
        }}
      >
        <Fallback />
      </main>
    );
  }

  try {
    const services = await getServices();

    const service = services.servicos.find(
      (service) => service.codigo === code
    );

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
          ["--fundo-servicos" as any]:
            services.cor_de_fundo_cabecalho || "#00000",
          ["--texto-servicos" as any]:
            services.cor_do_texto_cabecalho || "#fffff",
          ["--fundo-descricao" as any]:
            services.cor_de_fundo_descricao || "#fffff",
          ["--texto-descricao" as any]:
            services.cor_do_texto_descricao || "#00000",
          ["--borda-cta" as any]: services.cor_da_borda_cta || "#4CAF50",
          ["--texto-cta" as any]: services.cor_do_texto_cta || "#00000",

          ["--fundo-rodape" as any]: settings.cor_de_fundo_rodape || "#00000",
          ["--texto-rodape" as any]: settings.cor_de_texto_rodape || "#fffff",
          ["--cor-fundo-botao-agendar" as any]:
            settings.cor_de_fundo_do_botao_agendamento || "#fffff",
          ["--cor-texto-botao-agendar" as any]:
            settings.cor_de_texto_do_botao_agendamento || "#fffff",
        }}
      >
        <FixedWhatsAppButton number={settings.numero_de_whatsapp as string} />
        <Nav {...settings} servicos={services} />
        {Boolean(service) ? (
          <CnhCourse
            settings={settings}
            service={service!}
            checkoutEnabled={services.permitir_compra_servico_no_site}
          />
        ) : (
          <CourseNotFound settings={settings} servicos={services} />
        )}

        <Footer {...settings} />
      </main>
    );
  } catch (err) {
    const settings = await getSettings();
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
          ["--fundo-servicos" as any]:
            services.cor_de_fundo_cabecalho || "#00000",
          ["--texto-servicos" as any]:
            services.cor_do_texto_cabecalho || "#fffff",
          ["--fundo-descricao" as any]:
            services.cor_de_fundo_descricao || "#fffff",
          ["--texto-descricao" as any]:
            services.cor_do_texto_descricao || "#00000",
          ["--borda-cta" as any]: services.cor_da_borda_cta || "#4CAF50",
          ["--texto-cta" as any]: services.cor_do_texto_cta || "#00000",

          ["--fundo-rodape" as any]: settings.cor_de_fundo_rodape || "#00000",
          ["--texto-rodape" as any]: settings.cor_de_texto_rodape || "#fffff",
          ["--cor-fundo-botao-agendar" as any]:
            settings.cor_de_fundo_do_botao_agendamento || "#fffff",
          ["--cor-texto-botao-agendar" as any]:
            settings.cor_de_texto_do_botao_agendamento || "#fffff",
        }}
      >
        <Nav {...settings} servicos={services} />
        <CourseNotFound settings={settings} servicos={services} />{" "}
        <Footer {...settings} />
      </main>
    );
  }
}
