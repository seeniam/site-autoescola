"use client";
import { Button } from "@/components/Button/Button";
import { useShoppingCart } from "@/hooks/useShoppingCard";
import { currencyFormater } from "@/utils/currencyFormater";
import { PrismicNextImage } from "@prismicio/next";
import { PrismicRichText } from "@prismicio/react";
import {
  ConfiguracoesDoSiteDocumentData,
  ServicosDocumentDataServicosItem,
  Simplify,
} from "prismicio-types";
import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";
import FormWhatsApp from "@/sections/Home/Contact/FormWhatsApp";
import Image from "next/image";
import { calculateInstallment } from "@/utils/calculateInstallment";
import { getMaxInstallmentWithoutInterest } from "@/utils/getMaxInstallmentsWithoutInterest";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { TextInstallment } from "@/components/TextInstallment";

type Props = {
  service: Simplify<ServicosDocumentDataServicosItem>;
  settings: Simplify<ConfiguracoesDoSiteDocumentData>;
  checkoutEnabled: boolean;
};
export const CnhCourse = ({ service, settings, checkoutEnabled }: Props) => {
  const { handleIncreaseItemQuantity, cartQuantity, handleClearCart } =
    useShoppingCart();

  let [isOpen, setIsOpen] = useState(false);

  function closeModal() {
    setIsOpen(false);
  }

  function openModal() {
    setIsOpen(true);
  }

  function addItemToCart() {
    //caso já existe um curso de primeira habilitação ou inclusão no carrinho

    if (!service.codigo) return;
    if (cartQuantity > 0) {
      handleClearCart();
    }

    handleIncreaseItemQuantity(service.codigo);

    window.location.href = "/finalizar-compra?isFreeCourse=true&isService=true";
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
      amount: service.price || 0,
      boolInstallments: boolInstallmentsFee,
      card_number: "5555555555555", //Valor default só para calcular os juros
      installments: getMaxInstallmentWithoutInterest(boolInstallmentsFee),
      taxConfig: configParcelas,
      taxa_antecipacao: (Number(settings.taxa_de_antecipacao) || 0) / 100,
    }).finalValue || 0;

  const finalDividedValue =
    serviceValue / (getMaxInstallmentWithoutInterest(boolInstallmentsFee) || 1);

  return (
    <section>
      <section
        id="contato"
        className="overflow-hidden z-1 min-h-[400px] mb-10 relative py-16 text-texto-servicos"
      >
        <div className="absolute md:right-0 top-0 w-full md:max-w-[50%] z-[-1] h-full">
          <PrismicNextImage
            field={service.imagem || ""}
            className="object-cover w-full h-full"
            fallback={
              <Image
                src={"/image-fallback.svg"}
                alt="imagem"
                width={800}
                height={400}
                className="object-cover w-full h-full"
              />
            }
          />
        </div>
        <div className="md:bg-gradient-to-r bg-gradient-to-t from-fundo-servicos from-50% to-fundo-servicos/50 z-[-1] md:to-60% top-75% absolute top-0 w-full h-full" />

        <div className="container grid md:grid-cols-2 grid-cols-1">
          <div>
            <strong className="subtitle text-primary">Serviço</strong>
            <h1 className="text-4xl font-semibold md:text-5xl">
              {service.nome || "Nome do serviço"}
            </h1>
            <p className="mt-2">{service.descricao}</p>
            <div className="mt-10 max-w-56 w-full">
              <Button
                padding="10px"
                text="Peça agora"
                onClick={() =>
                  !checkoutEnabled ? openModal() : addItemToCart()
                }
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container pb-16">
        <div className="rounded-md grid md:grid-cols-2 gap-5 md:gap-10">
          <div className="shadow-sm bg-fundo-descricao text-texto-descricao p-6 rounded-md">
            <div className={`mt-4`}>
              <PrismicRichText field={service.requisitos} />
            </div>
          </div>

          <div className="border-2 border-borda-cta text-texto-cta shadow-sm p-6 rounded-md flex flex-col">
            <strong className="text-2xl text-texto-cta block mb-4">
              Valor
            </strong>
            <strong className="md:text-5xl text-3xl">
              {currencyFormater(service.price || 0)}{" "}
              <small className="text-lg">à vista</small>
            </strong>

            <TextInstallment amount={service.price || 0} settings={settings} />

            <div className="mt-10 w-full">
              <Button
                padding="10px"
                text="GARANTA SUA VAGA"
                onClick={() =>
                  !checkoutEnabled ? openModal() : addItemToCart()
                }
              />
            </div>
          </div>

          <div className="md:hidden block">
            <div className="flex items-center md:flex-row flex-col justify-center gap-5">
              <Button
                padding="10px"
                text="Garanta sua vaga"
                onClick={() =>
                  !checkoutEnabled ? openModal() : addItemToCart()
                }
              />
              <div className="max-w-full md:max-w-64 w-full">
                <WhatsAppLink
                  numero_de_whatsapp={settings.numero_de_whatsapp || ""}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={closeModal}>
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
    </section>
  );
};
