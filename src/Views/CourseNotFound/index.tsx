import { Nav } from "@/components/Nav";
import { NextLink } from "@/components/NextLink";
import { Footer } from "@/sections/Footer/Footer";
import {
  ConfiguracoesDoSiteDocumentData,
  ServicosDocumentData,
  Simplify,
} from "prismicio-types";
import React from "react";

type Props = {
  settings: Simplify<ConfiguracoesDoSiteDocumentData>;
  servicos: Simplify<ServicosDocumentData>;
};

export const CourseNotFound = ({ settings, servicos }: Props) => {
  return (
    <>
      <section className="flex flex-col items-center gap-20 container mt-section_sm md:mt-section">
        <div className="text-center">
          <h1 className="text-2xl md:text-4xl font-semibold">
            Curso ou serviço não encontrado
          </h1>
          <p className="mt-3 text-gray-600">
            Desculpe, mas não encontramos o curso ou serviço que você está
            procurando.
          </p>
        </div>
        <NextLink variant="secondary" href={"/cursos"} className="max-w-max">
          Voltar para a lista de cursos
        </NextLink>
      </section>
    </>
  );
};
