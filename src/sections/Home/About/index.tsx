"use client";
import { NextLink } from "@/components/NextLink";

import { PrismicNextImage } from "@prismicio/next";
import Image from "next/image";
import { ConfiguracoesDoSiteDocumentData, Simplify } from "prismicio-types";

export const About = (props: Simplify<ConfiguracoesDoSiteDocumentData>) => {
  return (
    <section
      id="sobre"
      className={`py-16 bg-fundo-sobre-nos text-texto-sobre-nos`}
    >
      <div className="container p-0">
        <div className="grid  rounded-md p-4 md:grid-cols-2 gap-5 md:gap-20 md:items-center">
          <div className="flex flex-col gap-5 md:gap-10">
            <div className="flex flex-col md:items-start items-center">
              <strong className="subtitle text-destaque-sobre-nos">
                Sobre nós
              </strong>
              <h2 className={`text-2xl md:text-4xl font-semibold`}>
                {props.titulo_sobre_nos || "Juntos fazendo história"}
              </h2>
              <div className="h-1 w-[96px] bg-destaque-sobre-nos my-4"></div>
              <p className="md:text-left text-center">
                {props.descricao_sobre_nos ||
                  "Descrição sobre o CFC, máximo 5 linhas"}
              </p>
            </div>

            <NextLink
              href={`https://wa.me/55${props.numero_de_whatsapp}?text=Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais`}
              className="flex items-center gap-3 md:w-max w-full"
            >
              Fale conosco!
            </NextLink>
          </div>
          <div>
            <PrismicNextImage
              field={props.imagem_sobre_nos}
              className="object-cover w-full"
              fallback={
                <Image
                  src={"/image-fallback.svg"}
                  alt="imagem"
                  width={800}
                  height={400}
                  className="object-cover"
                />
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};
