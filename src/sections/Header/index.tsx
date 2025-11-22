"use client";
import { NextLink } from "@/components/NextLink";
import {
  Car,
  CaretRight,
  CheckSquare,
  UsersFour,
  WhatsappLogo,
} from "phosphor-react";

import { ConfiguracoesDoSiteDocumentData, Simplify } from "prismicio-types";
import { PrismicNextImage } from "@prismicio/next";
import Image from "next/image";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export const Header = (props: ConfiguracoesDoSiteDocumentData) => {
  return (
    <div className="relative bg-fundo-cabecalho text-texto-cabecalho md:min-h-[608px] flex flex-col justify-center">
      <div className="absolute -z-1 w-full h-full md:block hidden">
        <PrismicNextImage
          field={props.imagem_do_cabecalho}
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
      <header className="grid lg:grid-cols-2 grid-cols-1 justify-between gap-20 container pt-20">
        <div className="relative z-1">
          <h1 className="md:text-5xl text-3xl font-semibold">
            {props.titulo_do_cabecalho || "Seu lindo título aqui"}
          </h1>
          <div className="flex flex-col gap-3 mt-5">
            <div className="flex items-center gap-2">
              <CheckSquare size={20} />
              <span>Excelente índice de aprovação no Detran</span>
            </div>
            <div className="flex items-center gap-2">
              <UsersFour size={20} />
              <span>Equipe capacitada</span>
            </div>
            <div className="flex items-center gap-2">
              <Car size={20} />
              <span>Ampla e renovada frota de veículos</span>
            </div>
          </div>

          <div className="max-w-64 w-full mt-10">
            <WhatsAppLink numero_de_whatsapp={props.numero_de_whatsapp || ""} />
          </div>
        </div>

        <div className="w-full h-full md:hidden block">
          <PrismicNextImage
            field={props.imagem_do_cabecalho_mobile}
            className="object-cover w-full h-full"
            fallback={
              <Image
                src={"/image-fallback.svg"}
                alt="imagem"
                width={400}
                height={400}
                className="object-cover w-full h-full"
              />
            }
          />
        </div>
      </header>
    </div>
  );
};
