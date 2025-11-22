"use client";
import { NextLink } from "@/components/NextLink";
import { isDarkColor } from "@/utils/isDarkColor";
import { ArrowRight } from "phosphor-react";
import { ConfiguracoesDoSiteDocumentData, Simplify } from "prismicio-types";

type Props = Simplify<ConfiguracoesDoSiteDocumentData> & {
  title: string;
  subTitle: string;
};

export const Cta = (props: Props) => {
  return (
    <section className="mt-10 md:mt-section_sm mb-10 p-4">
      <div
        className={`container p-6 rounded-md flex flex-col items-center gap-10 bg-fundo-cta-cursos text-texto-cta-cursos`}
      >
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl">{props.title}</h2>
          <p className="mt-4 text-center">{props.subTitle}</p>
        </div>
        <NextLink
          href={`https://wa.me/55${props.numero_de_whatsapp}?text=Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais`}
          className={`flex items-center gap-3 w-max`}
        >
          Fale conosco <ArrowRight size={20} />
        </NextLink>
      </div>
    </section>
  );
};
