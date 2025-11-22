import { FixedWhatsAppButton } from "@/components/FixedWhatsAppButton";
import { Nav } from "@/components/Nav";
import { getCourses } from "@/lib/getCourses";
import { getCoursesPageConfig } from "@/lib/getCoursesPageConfig";
import { getServices } from "@/lib/getServices";
import { getSettings } from "@/lib/getSettings";
import { ListCourses } from "@/sections/Courses/ListCourses";
import { Footer } from "@/sections/Footer/Footer";
import { Cta } from "@/sections/Home/Cta";

export const revalidate = 60; // segundos (atualiza a cada minuto)

export default async function Page() {
  const settings = await getSettings();
  const pageSettings = await getCoursesPageConfig();

  const courses = await getCourses();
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
        ["--fundo-beneficios" as any]:
          settings.cor_de_fundo_beneficios || "#00000",
        ["--texto-beneficios" as any]:
          settings.cor_do_texto_beneficios || "#fffff",
        ["--destaque-beneficios" as any]:
          settings.cor_de_destaque_beneficios || "#4CAF50",
        ["--fundo-servicos" as any]: settings.cor_de_fundo_servicos || "#00000",
        ["--texto-servicos" as any]: settings.cor_de_texto_servicos || "#fffff",
        ["--destaque-servicos" as any]:
          settings.cor_de_destaque_servicos || "#FEBA00",
        ["--fundo-servicos-card-impar" as any]:
          settings.cor_do_card_servicos_impar || "#FEBA00",
        ["--texto-servicos-card-impar" as any]:
          settings.cor_de_texto_card_servicos_impar || "#00000",
        ["--fundo-servicos-card-par" as any]:
          settings.cor_do_card_servicos_par || "#fffff",
        ["--texto-servicos-card-par" as any]:
          settings.cor_de_texto_card_servicos_par || "#00000",
        ["--fundo-cursos" as any]: settings.cor_de_fundo_cursos || "#00000",
        ["--texto-cursos" as any]: settings.cor_de_texto_cursos || "#fffff",
        ["--destaque-cursos" as any]:
          settings.cor_de_destaque_cursos || "#FEBA00",
        ["--fundo-depoimentos" as any]:
          settings.cor_de_fundo_depoimentos || "#00000",
        ["--texto-depoimentos" as any]:
          settings.cor_do_texto_depoimentos || "#fffff",
        ["--destaque-depoimentos" as any]:
          settings.cor_de_destaque_depoimentos || "#FEBA00",
        ["--fundo-card-depoimentos" as any]:
          settings.cor_de_fundo_card_depoimentos || "#00000",
        ["--texto-card-depoimentos" as any]:
          settings.cor_de_texto_card_depoimentos || "#fffff",
        ["--fundo-sobre-nos" as any]:
          settings.cor_de_fundo_sobre_nos || "#fffff",
        ["--texto-sobre-nos" as any]:
          settings.cor_de_texto_sobre_nos || "#00000",
        ["--destaque-sobre-nos" as any]:
          settings.cor_de_destaque_sobre_nos || "#FEBA00",
        ["--fundo-contato" as any]: settings.cor_de_fundo_contato || "#00000",
        ["--texto-contato" as any]: settings.cor_de_texto_contato || "#fffff",
        ["--destaque-contato" as any]:
          settings.cor_de_destaque_contato || "#FEBA00",
        ["--fundo-mapa" as any]: settings.cor_de_fundo_mapa || "#fffff",
        ["--texto-mapa" as any]: settings.cor_do_texto_mapa || "#00000",
        ["--fundo-cta-cursos" as any]:
          pageSettings.cor_de_fundo_cta || "#00000",
        ["--texto-cta-cursos" as any]:
          pageSettings.cor_do_texto_cta || "#fffff",
        ["--fundo-lista-cursos" as any]:
          pageSettings.cor_de_fundo_lista_cursos || "#fffff",
        ["--texto-lista-cursos" as any]:
          pageSettings.cor_de_texto_lista_cursos || "#00000",
        ["--destaque-lista-cursos" as any]:
          pageSettings.cor_de_destaque_lista_cursos || "#00000",
        ["--fundo-rodape" as any]: settings.cor_de_fundo_rodape || "#00000",
        ["--texto-rodape" as any]: settings.cor_de_texto_rodape || "#fffff",
        ["--cor-fundo-botao-agendar" as any]:
          settings.cor_de_fundo_do_botao_agendamento || "#fffff",
        ["--cor-texto-botao-agendar" as any]:
          settings.cor_de_texto_do_botao_agendamento || "#fffff",
      }}
    >
      <FixedWhatsAppButton number={settings.numero_de_whatsapp as string} />
      <div className="">
        <Nav {...settings} servicos={services} />
        {/* <CoursesSlide {...pageSettings} configs={settings} /> */}
        {Boolean(courses.cursos.length) && (
          <ListCourses cursos={courses} config={settings} />
        )}
        <Cta
          {...settings}
          title="Precisa de ajuda para escolher o seu curso?"
          subTitle="Fale com a nossa equipe que vamos te orientar"
        />
      </div>
      <Footer {...settings} />
    </main>
  );
}
