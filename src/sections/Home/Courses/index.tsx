"use client";
import { NextLink } from "@/components/NextLink";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { CourseCard } from "@/sections/Courses/CourseCard";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ConfiguracoesDoSiteDocumentData,
  CursosDocumentData,
  Simplify,
} from "prismicio-types";
import React from "react";

type Props = Simplify<ConfiguracoesDoSiteDocumentData> & {
  cursos: Simplify<CursosDocumentData>;
};

export const Courses = (props: Props) => {
  const originalDomainOnPrismic = props.dominio_do_site as string;
  const currentUrl =
    typeof window !== "undefined" ? window.location.origin : "";

  //Verificar se o link cadastrado no Prismic é diferente do dominio atual
  const isExternalReference =
    originalDomainOnPrismic && currentUrl !== originalDomainOnPrismic;

  const onlyFirstFourthCourses = props?.cursos?.cursos?.slice(0, 4);

  return (
    <section id="cursos" className={`py-16 bg-fundo-cursos text-texto-cursos`}>
      <div className="text-center px-3">
        <strong className="subtitle text-destaque-cursos">Cursos EAD</strong>
        <h2 className="text-2xl md:text-4xl font-semibold">
          {props.titulo_cursos || "Cursos à distância para sua comodidade"}
        </h2>
        <div className="h-1 w-[96px] bg-destaque-cursos mx-auto my-4"></div>
      </div>
      <div className="container grid md:grid-cols-2 lg:grid-cols-4 grid-cols-1 items-center gap-7 mt-5">
        {onlyFirstFourthCourses?.map((item, i) => (
          <CourseCard
            key={item.codigo}
            image={item.imagem.url || "/image-fallback.svg"}
            title={item.nome || "Nome do curso"}
            description={item.descricao || "Descrição do curso"}
            price={item.price || 0}
            url={
              isExternalReference
                ? `/inscricao/${item.codigo}?external=${originalDomainOnPrismic}`
                : `/inscricao/${item.codigo}`
            }
          />
        ))}
      </div>

      <div className="mt-20 container">
        <strong className="md:text-2xl font-semibold block text-center mb-5">
          Gostou? Tem muito mais!
        </strong>
        <div className="flex items-center md:flex-row flex-col justify-center gap-5">
          <NextLink
            className="max-w-full md:max-w-64 w-full"
            href={
              isExternalReference
                ? `/cursos?external=${originalDomainOnPrismic}`
                : "/cursos"
            }
          >
            Conheça nossos cursos
          </NextLink>
          <div className="max-w-full md:max-w-64 w-full">
            <WhatsAppLink numero_de_whatsapp={props.numero_de_whatsapp || ""} />
          </div>
        </div>
      </div>
    </section>
  );
};
