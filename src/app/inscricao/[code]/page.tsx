import { CoursesDataTypes } from "@/@types/CoursesDataTypes.types";
import { Fallback } from "@/components/Fallback";
import { FixedWhatsAppButton } from "@/components/FixedWhatsAppButton";
import { Nav } from "@/components/Nav";
import { getCourses } from "@/lib/getCourses";
import { getPageMatricula } from "@/lib/getPageMatricula";
import { getServices } from "@/lib/getServices";
import { getSettings } from "@/lib/getSettings";
import { api } from "@/services/api";
import { Course } from "@/Views/Course";
import { CourseNotFound } from "@/Views/CourseNotFound";

type Props = {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export const revalidate = 60; // segundos (atualiza a cada minuto)

export default async function Page({ params }: Props) {
  const settings = await getSettings();
  const services = await getServices();
  const pageMatricula = await getPageMatricula();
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
          ["--secondary-color" as any]: settings.cor_secundaria || "#00000",
          ["--primary-text-color" as any]:
            settings.cor_de_texto_dos_botoes_primarios || "#fffff",
          ["--fundo-rodape" as any]: settings.cor_de_fundo_rodape || "#00000",
          ["--texto-rodape" as any]: settings.cor_de_texto_rodape || "#fffff",
        }}
      >
        <Fallback />
      </main>
    );
  }

  try {
    const { data } = await api.get<CoursesDataTypes>(`/course?code=${code}`);
    const prismicCourses = await getCourses();
    const prismicCourse = prismicCourses.cursos.find(
      (course) => course.codigo === code
    );

    return (
      <main
        style={{
          ["--texto-navbar" as any]: settings.navbar_cor_do_texto || "#fffff",
          ["--icones" as any]: settings.cor_do_icone || "#FEBA00",
          ["--fundo-whatsapp" as any]:
            settings.cor_de_botao_whatsapp || "#4CAF50",
          ["--texto-whatsapp" as any]:
            settings.cor_de_texto_do_botao_whatsapp || "#fffff",
          ["--primary-color" as any]: settings.cor_primaria || "#00000",
          ["--secondary-color" as any]: settings.cor_secundaria || "#00000",
          ["--primary-text-color" as any]:
            settings.cor_de_texto_dos_botoes_primarios || "#fffff",
          ["--secondary-text-color" as any]:
            settings.cor_de_texto_dos_botoes_secundarios || "#fffff",
          ["--fundo-navbar" as any]: settings.navbar_cor_de_fundo || "#00000",
          ["--texto-navbar" as any]: settings.navbar_cor_do_texto || "#fffff",
          ["--fundo-cabecalho" as any]:
            pageMatricula.cor_de_fundo_cabecalho || "#fffff",
          ["--texto-cabecalho" as any]:
            pageMatricula.cor_do_texto_cabecalho || "#00000",
          ["--destaque-cabecalho" as any]:
            pageMatricula.cor_de_destaque_cabecalho || "#00000",

          ["--fundo-descricao" as any]:
            pageMatricula.cor_de_fundo_descricao || "#00000",
          ["--texto-descricao" as any]:
            pageMatricula.cor_de_texto_descricao || "#fffff",

          ["--fundo-beneficios" as any]:
            pageMatricula.cor_de_fundo_beneficios || "#00000",
          ["--texto-beneficios" as any]:
            pageMatricula.cor_do_texto_beneficios || "#fffff",

          ["--fundo-conteudo" as any]:
            pageMatricula.cor_de_fundo_conteudo || "#00000",
          ["--texto-conteudo" as any]:
            pageMatricula.cor_do_texto_conteudo || "#fffff",

          ["--fundo-professores" as any]:
            pageMatricula.cor_de_fundo_professores || "#00000",
          ["--texto-professores" as any]:
            pageMatricula.cor_do_texto_professores || "#fffff",

          ["--fundo-cta-cursos" as any]:
            pageMatricula.cor_de_fundo_cta || "#00000",
          ["--texto-cta-cursos" as any]:
            pageMatricula.cor_do_texto_cta || "#fffff",

          ["--fundo-faq" as any]: pageMatricula.cor_de_fundo_faq || "#00000",
          ["--texto-faq" as any]: pageMatricula.cor_do_texto_faq || "#fffff",

          ["--fundo-cta-faq" as any]:
            pageMatricula.cor_de_fundo_faq_cta || "#00000",
          ["--texto-cta-faq" as any]:
            pageMatricula.cor_do_texto_cta_faq || "#fffff",

          ["--fundo-cta-flutuante" as any]:
            pageMatricula.cor_de_fundo_card_flutuante || "#00000",
          ["--texto-cta-flutuante" as any]:
            pageMatricula.cor_do_texto_card_flutuante || "#fffff",
          ["--destaque-cta-flutuante" as any]:
            pageMatricula.cor_de_destaque_card_flutuante || "#fffff",

          ["--fundo-servicos" as any]:
            settings.cor_de_fundo_servicos || "#00000",
          ["--texto-servicos" as any]:
            settings.cor_de_texto_servicos || "#fffff",
          ["--fundo-rodape" as any]: settings.cor_de_fundo_rodape || "#00000",
          ["--texto-rodape" as any]: settings.cor_de_texto_rodape || "#fffff",
          ["--cor-fundo-botao-agendar" as any]:
            settings.cor_de_fundo_do_botao_agendamento || "#fffff",
          ["--cor-texto-botao-agendar" as any]:
            settings.cor_de_texto_do_botao_agendamento || "#fffff",
        }}
      >
        <FixedWhatsAppButton
          bottom="190px"
          number={settings.numero_de_whatsapp as string}
        />
        <Nav {...settings} servicos={services} />
        <Course
          course={data}
          settings={settings}
          prismicCourse={prismicCourse}
          isEnabledComparePrice={prismicCourses.preco_comparativo}
          isPurchaseEnabled={prismicCourses.permitir_compra_curso_no_site}
        />
      </main>
    );
  } catch (err) {
    const settings = await getSettings();
    const services = await getServices();

    return <CourseNotFound settings={settings} servicos={services} />;
  }
}
