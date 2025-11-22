"use client";
import { ConfiguracoesDoSiteDocumentData, Simplify } from "prismicio-types";

export const Footer = (props: Simplify<ConfiguracoesDoSiteDocumentData>) => {
  const originalDomainOnPrismic = props.dominio_do_site as string;
  const currentUrl =
    typeof window !== "undefined" ? window.location.origin : "";

  //Verificar se o link cadastrado no Prismic é diferente do dominio atual
  const isExternalReference =
    originalDomainOnPrismic && currentUrl !== originalDomainOnPrismic;

  if (isExternalReference) return null;
  return (
    <footer
      className={`pt-[28px] pb-[42px] md:text-center lg:text-left bg-fundo-rodape text-texto-rodape`}
    >
      <div className="container flex md:flex-row flex-col items-center md:items-start md:justify-between gap-2">
        <p className="text-sm md:text-left text-center">
          Todos os direitos reservados ao {" "}
          {props.nome_do_cfc || "Nome da empresa"} © 2025
        </p>

        <a
          href="https://unicfc.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm md:text-left text-center"
        >
          Desenvolvido por Neemias Santos
        </a>
      </div>
    </footer>
  );
};
