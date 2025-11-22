import React from "react";
import { Slide } from "./Slide";
import {
  ConfiguracoesDoSiteDocumentData,
  PaginaDeCursosDocumentData,
  Simplify,
} from "prismicio-types";

type Props = Simplify<PaginaDeCursosDocumentData> & {
  configs: Simplify<ConfiguracoesDoSiteDocumentData>;
};

export const CoursesSlide = (props: Props) => {
  return (
    <section className={`mt-section_sm container p-4 md:p-0 rounded-md`}>
      <div className="bg-fundo-slide-cursos px-4 py-10 rounded-md text-texto-slide-cursos">
        <Slide {...props} />
      </div>
    </section>
  );
};
