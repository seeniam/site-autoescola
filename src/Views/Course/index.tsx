"use client";
import React, { Fragment, useRef, useState } from "react";
import {
  CalendarCheck,
  CalendarPlus,
  CircleNotch,
  FacebookLogo,
  InstagramLogo,
  Phone,
  Timer,
  Star,
  WhatsappLogo,
  CaretDoubleLeft,
  CaretDoubleUp,
  CaretLeft,
  CaretRight,
  FilePdf,
  Note,
  YoutubeLogo,
  CaretDoubleDown,
} from "phosphor-react";
import Image from "next/image";
import { CoursesDataTypes } from "@/@types/CoursesDataTypes.types";
import Link from "next/link";
import { currencyFormater } from "@/utils/currencyFormater";
import { Footer } from "@/sections/Footer/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import MultiDevices from "@/Icons/MultiDevices";
import VideoPlay from "@/Icons/VideoPlay";
import Device from "@/Icons/Device";
import Disclosure from "@/components/Disclosure";
import { Faq } from "@/components/Faq";
import { useShoppingCart } from "@/hooks/useShoppingCard";
import { AnimatePresence, useInView } from "framer-motion";
import { SpotlightPriceCta } from "@/components/SpotlightPriceCta";
import {
  ConfiguracoesDoSiteDocumentData,
  CursosDocumentDataCursosItem,
  Simplify,
} from "prismicio-types";
import { PrismicNextImage } from "@prismicio/next";
import { calculateInstallment } from "@/utils/calculateInstallment";
import { getMaxInstallmentWithoutInterest } from "@/utils/getMaxInstallmentsWithoutInterest";
import { Dialog, Transition } from "@headlessui/react";
import FormWhatsApp from "@/sections/Home/Contact/FormWhatsApp";
import { Button } from "@/components/Button/Button";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { TextInstallment } from "@/components/TextInstallment";

const faq = [
  {
    title: "Comprei meu curso, como faço para acessar?",
    content:
      "Após a confirmação do pagamento, você receberá um e-mail com as instruções de acesso. No e-mail, haverá um link para o site da UNICFC EAD, onde você poderá fazer login com os dados cadastrados.",
  },
  {
    title: "Como sei que minha compra foi finalizada com sucesso?",
    content:
      "Você receberá uma confirmação de pagamento por e-mail. Após a validação do pagamento, o curso será liberado automaticamente em sua conta.",
  },
  {
    title: "Recebo certificado ao concluir o curso?",
    content:
      "Sim! Após concluir todas as etapas do curso e realizar a avaliação final com aprovação, você poderá emitir seu certificado diretamente pela plataforma.",
  },
  {
    title: "Posso interromper e retomar o curso a qualquer momento?",
    content:
      "Sim. Você pode pausar suas aulas e retomar de onde parou, desde que esteja dentro do prazo de conclusão do curso e dentro dos limites de estudo diários.",
  },
  {
    title: "Posso acessar o curso pelo celular?",
    content:
      "Sim! Nossa plataforma Unicfc EAD  é totalmente responsiva e permite que você acesse o curso pelo celular ou tablet com a mesma qualidade.",
  },
  {
    title: "Esqueci minha senha, como faço para recuperar?",
    content: `Em caso de esquecimento da senha de acesso ou bloqueio, clique em esqueci minha senha e siga as recomendações para alteração da senha. Ainda, nosso suporte está disponível por WhatsApp (51 9200-0514) ou diretamente no site <a class="text-blue-700" href="www.unicfcead.com.br/suporte">(www.unicfcead.com.br/suporte)</a> para lhe auxiliar.`,
  },
];

type Props = {
  prismicCourse: Simplify<CursosDocumentDataCursosItem> | undefined;
  settings: Simplify<ConfiguracoesDoSiteDocumentData>;
  course: CoursesDataTypes;
  isEnabledComparePrice: boolean;
  isPurchaseEnabled: boolean;
};

export const Course = ({
  settings,
  course,
  prismicCourse,
  isEnabledComparePrice,
  isPurchaseEnabled,
}: Props) => {
  const firstSectionRef = useRef<HTMLElement>(null);
  const isInViewport = useInView(firstSectionRef);
  const footerRef = useRef<HTMLDivElement>(null);
  const isFooterInViewport = useInView(footerRef);
  const { handleIncreaseItemQuantity, cartQuantity, handleClearCart } =
    useShoppingCart();

  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);
  let [isOpen, setIsOpen] = useState(false);

  const [sliderRef, instanceRef] = useKeenSlider({
    mode: "snap",
    slides: {
      perView: "auto",
      spacing: 30,
    },
    initial: 0,
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created() {
      setLoaded(true);
    },
  });

  function addItemToCart() {
    //caso já existe um curso de primeira habilitação ou inclusão no carrinho

    if (cartQuantity > 0) {
      handleClearCart();
    }

    handleIncreaseItemQuantity(course.code);

    window.location.href = "/finalizar-compra";
  }

  function closeModal() {
    setIsOpen(false);
  }

  function openModal() {
    setIsOpen(true);
  }

  const configParcelas = {
    visa_master_cabral: {
      credito_vista: (Number(settings.tx_credito_a_vista_vmc) || 0) / 100,
      parcelado_6x: (Number(settings.tx_parcelamento_vmc) || 0) / 100,
      parcelado_6x_mais: (Number(settings.tx_parcelamento_vmc_plus) || 0) / 100,
    },
    elo: {
      credito_vista: (Number(settings.tx_credito_a_vista_elo) || 0) / 100,
      parcelado_6x: (Number(settings.tx_parcelamento_elo) || 0) / 100,
      parcelado_6x_mais: (Number(settings.tx_parcelamento_elo_plus) || 0) / 100,
    },
    hipercard_amex: {
      credito_vista: (Number(settings.tx_credito_a_vista_ha) || 0) / 100,
      parcelado_6x: (Number(settings.tx_parcelamento_ha) || 0) / 100,
      parcelado_6x_mais: (Number(settings.tx_parcelamento_ha_plus) || 0) / 100,
    },
  };

  const boolInstallmentsFee = {
    1: settings.parcela_1,
    2: settings.parcela_2,
    3: settings.parcela_3,
    4: settings.parcela_4,
    5: settings.parcela_5,
    6: settings.parcela_6,
    7: settings.parcela_7,
    8: settings.parcela_8,
    9: settings.parcela_9,
    10: settings.parcela_10,
    11: settings.parcela_11,
    12: settings.parcela_12,
  };

  const serviceValue =
    calculateInstallment({
      amount: course.amount || 0,
      boolInstallments: boolInstallmentsFee,
      card_number: "5555555555555",
      installments: getMaxInstallmentWithoutInterest(boolInstallmentsFee),
      taxConfig: configParcelas,
      taxa_antecipacao: (Number(settings.taxa_de_antecipacao) || 0) / 100,
    }).finalValue || 0;

  const finalDividedValue =
    serviceValue / (getMaxInstallmentWithoutInterest(boolInstallmentsFee) || 1);

  return (
    <>
      <main>
        <header
          ref={firstSectionRef}
          className="bg-fundo-cabecalho text-texto-cabecalho min-h-[400px] flex flex-col pt-10"
        >
          <div className="container relative max-w-[1280px] flex flex-col md:flex-row-reverse items-center gap-10 justify-between py-5">
            <div className="relative min-h-[400px] w-full md:hidden block">
              <div
                style={{ backgroundImage: `url(${course.banner})` }}
                className="max-w-full w-full bg-cover min-h-[400px] absolute"
              ></div>
              <div className="linear-shadow"></div>
            </div>
            <div className="md:max-w-[500px] w-full md:min-h-auto min-h-[400px] md:block hidden">
              <Image
                className="w-full"
                src={course.banner}
                width={500}
                height={600}
                alt={prismicCourse?.nome || ""}
              />
            </div>

            <div className="max-w-[800px] w-full">
              <h1 className="text-destaque-cabecalho font-bold text-xl lg:text-4xl uppercase">
                Curso Online {prismicCourse?.nome}
              </h1>

              <div className="grid md:grid-cols-2 grid-cols-1 gap-2 mt-10">
                <div className="flex items-center gap-2  text-sm">
                  <Timer
                    size={25}
                    className="text-destaque-cabecalho"
                    weight="fill"
                  />
                  <p>Duração: {prismicCourse?.carga_horaria}h</p>
                </div>
                <div className="flex items-center gap-2  text-sm">
                  <CalendarCheck
                    size={25}
                    className="text-destaque-cabecalho"
                    weight="fill"
                  />
                  <p>Reconhecido e Homologado pela SENATRAN</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 grid-cols-1 gap-2 mt-2">
                <div className="flex items-center gap-2  text-sm">
                  <CalendarPlus
                    size={25}
                    className="text-destaque-cabecalho"
                    weight="fill"
                  />
                  <p>Validade: 5 anos para todo o Brasil</p>
                </div>
                <div className="flex items-center gap-2  text-sm">
                  <Star
                    size={25}
                    className="text-destaque-cabecalho"
                    weight="fill"
                  />
                  <p>Certificado: Integrado com o Detran</p>
                </div>
              </div>

              <div className="mt-10 ">
                <p>
                  {isEnabledComparePrice && (
                    <>
                      <small>
                        De{" "}
                        <b className="line-through text-destaque-cabecalho">
                          {" "}
                          {currencyFormater(
                            (prismicCourse?.price || 597.9) * 1.7
                          )}
                        </b>
                      </small>
                      <br />
                    </>
                  )}
                  por{" "}
                  <b className="text-destaque-cabecalho text-xl">
                    {" "}
                    {currencyFormater(prismicCourse?.price || 0)}
                  </b>
                  <TextInstallment
                    amount={prismicCourse?.price || 0}
                    settings={settings}
                  />
                </p>
              </div>

              <div className="flex flex-col-reverse md:flex-col">
                <div className="mt-5 md:mt-10 flex md:flex-row flex-col md:items-center gap-5">
                  <WhatsAppButton
                    number={settings.numero_de_whatsapp as string}
                    text="Orientação gratuita"
                  />

                  <div className="flex items-center md:flex-row flex-col gap-3 text-destaque-cabecalho">
                    <CaretDoubleLeft size={45} className="md:block hidden" />
                    <CaretDoubleUp size={45} className="md:hidden block" />
                    <p>
                      Fale com um atendente sem compromisso e tire todas as suas
                      dúvidas!
                    </p>
                  </div>
                </div>
                <Button
                  onClick={() =>
                    !isPurchaseEnabled ? openModal() : addItemToCart()
                  }
                  variant="secondary"
                  text="Matricule-se"
                  className="w-full md:max-w-[280px] mt-4"
                />
              </div>
            </div>
          </div>

          <span className="animate-bounce text-secondary mx-auto">
            <CaretDoubleDown size={50} className="text-secondary" />
          </span>
        </header>

        <section className="bg-fundo-descricao text-texto-descricao flex flex-col">
          <section className="py-20">
            <div className="container max-w-[1280px] flex lg:flex-row flex-col gap-5 justify-center">
              <div className="flex flex-col lg:max-w-md gap-5 pb-5">
                <strong className="text-3xl max-w-sm relative z-20">
                  {course.page_content?.title}
                </strong>
                <div className="flex flex-col text-gray-500 gap-5 relative z-20">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: course.page_content?.short_description,
                    }}
                  />
                </div>

                <div className="relative flex-1 w-full h-full navigation-wrapper">
                  <div ref={sliderRef} className="keen-slider min-h-[100px]">
                    <div className="keen-slider__slide rounded-lg shadow-lg bg-gray-200 text-gray-600 p-[20px] h-max min-w-[300px]">
                      <div className="flex gap-2">
                        <MultiDevices />
                        <div className="flex flex-col gap-1">
                          Estude em dispositivos móveis ou desktop
                        </div>
                      </div>
                    </div>

                    <div className="keen-slider__slide rounded-lg shadow-lg bg-gray-200 text-gray-600 p-[20px] h-max min-w-[300px]">
                      <div className="flex gap-2">
                        <FilePdf size={32} />
                        <div className="flex flex-col gap-1">
                          Baixe nossa apostila em PDF e estude onde quiser!
                        </div>
                      </div>
                    </div>

                    <div className="keen-slider__slide rounded-lg shadow-lg bg-gray-200 text-gray-600 p-[20px] h-max min-w-[300px]">
                      <div className="flex gap-2">
                        <VideoPlay />
                        <div className="flex flex-col gap-1">
                          Explore vídeos explicativos e aprenda no seu ritmo!
                        </div>
                      </div>
                    </div>
                  </div>

                  {loaded && instanceRef.current && (
                    <>
                      <button
                        className="absolute bottom-[-50px] group disabled:cursor-not-allowed"
                        onClick={(e: any) =>
                          e.stopPropagation() || instanceRef.current?.prev()
                        }
                        disabled={currentSlide === 0}
                      >
                        <CaretLeft />
                      </button>
                      <button
                        className="absolute left-[30px] bottom-[-50px] group disabled:cursor-not-allowed"
                        onClick={(e: any) =>
                          e.stopPropagation() || instanceRef.current?.next()
                        }
                        disabled={
                          currentSlide ===
                          instanceRef?.current?.track.details.slides.length! - 1
                        }
                      >
                        <CaretRight />
                      </button>
                    </>
                  )}
                </div>

                <Button
                  className=" mt-20 relative z-20"
                  variant="secondary"
                  onClick={() =>
                    !isPurchaseEnabled ? openModal() : addItemToCart()
                  }
                  text="Matricule-se"
                />
              </div>

              <div className="relative z-10 flex-1 mx-auto lg:mx-auto">
                <div className="md:block hidden md:bg-inherit md:bg-gradient-to-l from-fundo-descricao pointer-events-none from-65% to-fundo-descricao/50 to-90% w-full h-full absolute left-[-250px] z-[-1]"></div>
                <div className="xl:absolute right-0 top-[-50px]">
                  <Image
                    src={course?.page_content?.course_mockup}
                    width={800}
                    height={600}
                    alt=""
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-fundo-beneficios text-texto-beneficios py-20 z-1 relative">
            <div className="container max-w-[1280px]">
              <h3 className="text-3xl font-bold /90 text-center">
                Os maiores benefícios para você
              </h3>
              <p className="text-center mt-5">
                Veja o que você ganha ao adquirir esse curso
              </p>

              <div className="grid md:grid-cols-3 grid-cols-1 gap-5 mt-20">
                <div className="rounded-md p-4 flex md:flex-row flex-col gap-3 items-start">
                  <div className="p-1 bg-fundo-beneficios shadow-sm rounded-md w-max">
                    <FilePdf size={30} />
                  </div>
                  <strong className="text-lg font-medium">
                    Baixe nossa apostila em PDF e estude onde quiser!
                  </strong>
                </div>
                <div className="rounded-md p-4 flex md:flex-row flex-col gap-3 items-start">
                  <div className="p-1 bg-fundo-beneficios  shadow-sm rounded-md w-max">
                    <VideoPlay />
                  </div>

                  <strong className="text-lg font-medium">
                    Explore vídeos explicativos e aprenda no seu ritmo!
                  </strong>
                </div>
                <div className="rounded-md p-4 flex md:flex-row flex-col gap-3 items-start">
                  <div className="p-1 bg-fundo-beneficios  shadow-sm rounded-md w-max">
                    <Note size={30} />
                  </div>

                  <strong className="text-lg font-medium">
                    Faça anotações durante as aulas e consulte quando precisar!
                  </strong>
                </div>
                <div className="rounded-md p-4 flex md:flex-row flex-col gap-3 items-start">
                  <div className="p-1 bg-fundo-beneficios  shadow-sm rounded-md w-max">
                    <Device />
                  </div>

                  <strong className="text-lg font-medium">
                    Plataforma de estudos está disponível 24h online, garantindo
                    acesso a qualquer hora.
                  </strong>
                </div>
                <div className="rounded-md p-4 flex md:flex-row flex-col gap-3 items-start">
                  <div className="p-1 bg-fundo-beneficios  shadow-sm rounded-md w-max">
                    <YoutubeLogo size={30} />
                  </div>

                  <strong className="text-lg font-medium">
                    Veja questões comentadas no nosso canal do YouTube!
                  </strong>
                </div>
                <div className="rounded-md p-4 flex md:flex-row flex-col gap-3 items-start">
                  <div className="p-1 bg-fundo-beneficios  shadow-sm rounded-md w-max">
                    <FilePdf size={30} className="" />
                  </div>

                  <strong className="text-lg font-medium">
                    Suporte humanizado e qualificado, disponível das 7h30 às 23h
                    para atender todas as suas necessidades;
                  </strong>
                </div>
              </div>

              <Button
                className="mt-20 max-w-[400px] mx-auto"
                text="Matricule-se"
                variant="secondary"
                onClick={() =>
                  !isPurchaseEnabled ? openModal() : addItemToCart()
                }
              />
            </div>
          </section>

          <section className="bg-fundo-conteudo text-texto-conteudo py-20">
            <div className="container max-w-[1280px]">
              <h3 className="text-3xl font-bold text-center max-w-3xl mx-auto">
                Como funciona o{" "}
                {course.title?.startsWith("CURSO") ? "" : "curso"}{" "}
                {course?.title}
              </h3>
              <p className="text-center mt-5">
                Veja como funciona todo o curso
              </p>

              <div
                className="mt-10 text-center mx-auto max-w-2xl font-medium"
                dangerouslySetInnerHTML={{
                  __html: course.page_content?.short_description,
                }}
              ></div>

              {prismicCourse?.conteudo && (
                <div className="w-full max-w-[600px] mx-auto mt-10 text-texto-conteudo">
                  <Disclosure
                    title={`Veja a descrição completa do curso`}
                    content={prismicCourse?.conteudo}
                  />
                </div>
              )}
            </div>
          </section>

          {Boolean(course.page_content?.course_video) && (
            <section className="text-black bg-linear-secondary py-20">
              <div className="container max-w-[1280px]">
                <h3 className="text-3xl font-bold text-center">
                  Ainda em dúvida?
                </h3>
                <p className="text-center mt-5">
                  Veja em vídeo como é o conteúdo e dinâmica do curso
                </p>

                <div className="w-full min-h-[300px] bg-dark my-10 rounded-md justify-center">
                  <video
                    src={course.page_content?.course_video}
                    className="mx-auto"
                    controls
                    controlsList="nofullscreen nodownload noremoteplayback noplaybackrate foobar "
                  ></video>
                </div>
    
                <Button
                className="bg-secondary w-full max-w-[600px] mx-auto  p-3 rounded-md text-center mt-20 block"
                text="Matricule-se"
                variant="secondary"
                onClick={() =>
                  !isPurchaseEnabled ? openModal() : addItemToCart()
                }
              />
              </div>
            </section>
          )}

          <section className="bg-fundo-professores text-texto-professores py-20">
            <div className="container max-w-[1280px]">
              <div>
                <h3 className="text-3xl font-bold  text-center">
                  Quem são seus professores
                </h3>
                <p className="text-center  mt-5">
                  Conheça quem vai te ensinar sobre trânsito
                </p>
              </div>

              {course?.teachers?.map((teacher, index) => (
                <div
                  key={teacher.id}
                  className={`grid md:grid-cols-2 gap-10 mt-20`}
                >
                  {index % 2 === 0 ? (
                    <>
                      <div className="hidden md:block">
                        <strong className="text-3xl">{teacher.name}</strong>
                        <p className="text-sm mt-5">{teacher.resume}</p>
                      </div>

                      <div className="relative md:-top-20">
                        <Image
                          src={teacher.image}
                          alt=""
                          width={500}
                          height={500}
                        />
                        <div className="absolute top-0 bg-gradient-to-t from-fundo-professores from-10% to-fundo-professores/50 to-50% z-10 w-full h-full" />
                      </div>

                      <div className="block md:hidden">
                        <strong className="text-3xl">{teacher.name}</strong>
                        <p className="text-sm mt-5">{teacher.resume}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="relative md:-top-20">
                        <Image
                          src={teacher.image}
                          alt=""
                          width={500}
                          height={500}
                        />
                        <div className="absolute top-0 bg-gradient-to-t from-fundo-professores from-10% to-fundo-professores/50 to-50% z-10 w-full h-full" />
                      </div>

                      <div>
                        <strong className="text-3xl">{teacher.name}</strong>
                        <p className="text-sm mt-5">{teacher.resume}</p>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </section>

          <div className="bg-fundo-cta-cursos text-texto-cta-cursos py-20 sticky">
            <div className="container max-w-[1280px]">
              <h2 className="text-3xl font-semibold  capitalizes text-center">
                Começe agora mesmo,{" "}
                <b className="text-secondary font-semibold">
                  Faça a sua matrícula
                </b>
              </h2>

              <Button
                className="bg-secondary  w-full max-w-[400px] mx-auto  p-3 rounded-md text-center mt-20 block"
                text="Quero me matricular"
                variant="secondary"
                onClick={() =>
                  !isPurchaseEnabled ? openModal() : addItemToCart()
                }
              />
            </div>
          </div>

          <section className="bg-fundo-faq text-texto-faq py-20">
            <div className="container max-w-[1280px]">
              <div className="grid gap-10 lg:grid-cols-2">
                <div>
                  <h3 className="text-3xl font-bold">
                    Ficou com alguma dúvida?
                  </h3>
                  <p className="mb-10 mt-5">
                    Confira as respostas das perguntas frequentes ou entre em
                    contato conosco:
                  </p>
                  <div className="p-10 rounded-md w-full bg-fundo-cta-faq text-texto-cta-faq flex md:flex-row flex-col justify-center items-center gap-7">
                    <div>
                      <strong className="text-2xl">WhatsApp ST Assessoria em Transporte</strong>
                      <p className="mt-3">
                        Atendimento personalizado:
                        <br />
                        Segunda a sexta de 8h às 18h.
                      </p>
                    </div>

                    <WhatsAppLink
                      className="max-w-64"
                      text="Fale com um atendente"
                      numero_de_whatsapp={settings.numero_de_whatsapp || ""}
                    />
                  </div>
                </div>

                <div>
                  {faq.map((faq, index) => (
                    <Faq key={index} title={faq.title} content={faq.content} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </section>
      </main>
      <AnimatePresence>
        {!isInViewport && !isFooterInViewport && (
          <SpotlightPriceCta
            course={prismicCourse!}
            onClickButton={() => addItemToCart()}
          />
        )}
      </AnimatePresence>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-20" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <Dialog.Title
                    as="h3"
                    className="text-lg font-medium leading-6 text-gray-900"
                  >
                    Entre em contato
                  </Dialog.Title>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Nós temos uma equipe especializada para te atender
                    </p>
                  </div>

                  <div className="mt-4">
                    <FormWhatsApp {...settings} />
                    <button
                      type="button"
                      className="mt-10 ml-auto inline-flex justify-center rounded-md border border-transparent px-4 py-2 text-sm font-medium text-gray-900 bg-gray-200"
                      onClick={closeModal}
                    >
                      Fechar
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
      <div ref={footerRef}></div>
      <Footer {...settings} />
    </>
  );
};
