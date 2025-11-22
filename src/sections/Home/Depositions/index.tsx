import { Slide } from "./Slide";
import { ConfiguracoesDoSiteDocumentData, Simplify } from "prismicio-types";
import { isDarkColor } from "@/utils/isDarkColor";
import { PrismicRichText } from "@prismicio/react";

export const Depositions = (
  props: Simplify<ConfiguracoesDoSiteDocumentData>
) => {
  return (
    <section
      id="depoimentos"
      className={`bg-fundo-depoimentos text-texto-depoimentos px-4 py-16`}
    >
      <div className="rounded-md">
        <div className={`text-center`}>
          <strong className={`subtitle text-destaque-depoimentos`}>
            Depoimentos
          </strong>
          <h2 className={`text-2xl md:text-4xl font-semibold`}>
            {props.titulo_depoimentos || "Nossos alunos satisfeitos"}
          </h2>
          <div className="h-1 w-[96px] bg-destaque-depoimentos mx-auto my-4"></div>

          <PrismicRichText field={props.subtitulo_depoimentos} />
        </div>

        <Slide {...props} />
      </div>
    </section>
  );
};
