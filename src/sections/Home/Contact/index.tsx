"use client";
import React from "react";
import FormWhatsApp from "./FormWhatsApp";
import { ConfiguracoesDoSiteDocumentData, Simplify } from "prismicio-types";
import { PrismicNextImage } from "@prismicio/next";
import Image from "next/image";

export const Contact = (props: Simplify<ConfiguracoesDoSiteDocumentData>) => {
  return (
    <div className="bg-fundo-contato md:bg-inherit text-texto-contato relative overflow-hidden md:min-h-[770px] py-16 md:py-4">
      <div className="absolute z-[-1] w-full max-w-full h-full hidden md:block top-0 left-0">
        <PrismicNextImage
          field={props.imagem_de_fundo_contato || ""}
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

      <div className="md:bg-inherit md:bg-gradient-to-l from-fundo-contato from-50% to-fundo-contato/50 z-[-1] to-60% absolute top-0 w-full h-full" />

      <section id="contato" className="">
        <div
          className={`container p-0 grid md:grid-cols-2 gap-10 text-texto-contato`}
        >
          <div className="md:block hidden"></div>
          <FormWhatsApp {...props} />
        </div>
      </section>
    </div>
  );
};
