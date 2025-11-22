"use client";

import { PrismicNextImage } from "@prismicio/next";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ConfiguracoesDoSiteDocumentData,
  ServicosDocumentDataServicosItem,
  Simplify,
} from "prismicio-types";

interface IProps {
  cardTextColorClass: string;
  item: Simplify<ServicosDocumentDataServicosItem>;
  config: Simplify<ConfiguracoesDoSiteDocumentData>;
  bgClass: string;
}
export const ServiceCard = ({
  item,
  cardTextColorClass,
  bgClass,
  config,
}: IProps) => {
  const originalDomainOnPrismic = config.dominio_do_site as string;
  const currentUrl =
    typeof window !== "undefined" ? window.location.origin : "";

  //Verificar se o link cadastrado no Prismic é diferente do dominio atual
  const isExternalReference =
    originalDomainOnPrismic && currentUrl !== originalDomainOnPrismic;

  function generateLink(service: Simplify<ServicosDocumentDataServicosItem>) {
    const href = isExternalReference
      ? `/cnh/${service.codigo}?external=${originalDomainOnPrismic}`
      : `/cnh/${service.codigo}`;
    return href;
  }
  return (
    <Link
      key={item.codigo}
      href={generateLink(item || "")}
      className={`group flex flex-col w-full rounded-md overflow-hidden`}
    >
      {Boolean(item.imagem.url) && (
        <PrismicNextImage
          field={item.imagem}
          className="object-cover h-[200px]"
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
      )}
      <div className={`p-5 ${cardTextColorClass} ${bgClass}`}>
        <strong className="block md:mt-10 text-[20px]">
          {item.nome || "Nome do serviço"}
        </strong>
        <p className="mt-3  md:mb-10">{item.descricao || "Descrição breve"}</p>
      </div>
    </Link>
  );
};
