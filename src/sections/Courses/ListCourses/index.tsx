"use client";
import React, { Fragment, useState } from "react";
import { Listbox, Transition } from "@headlessui/react";
import {
  ConfiguracoesDoSiteDocumentData,
  CursosDocumentData,
  CursosDocumentDataCursosItem,
  Simplify,
} from "prismicio-types";
import { CaretDown, Check } from "phosphor-react";
import { CourseCard } from "../CourseCard";

interface IProps {
  cursos: Simplify<CursosDocumentData>;
  config: Simplify<ConfiguracoesDoSiteDocumentData>;
}

export const ListCourses = ({ cursos, config }: IProps) => {
  const originalDomainOnPrismic = config.dominio_do_site as string;
  const currentUrl =
    typeof window !== "undefined" ? window.location.origin : "";

  //Verificar se o link cadastrado no Prismic é diferente do dominio atual
  const isExternalReference =
    originalDomainOnPrismic && currentUrl !== originalDomainOnPrismic;

  const filterOptions = cursos.cursos?.map((course) => {
    return {
      name: `Cursos de ${course.tipo_de_curso}`,
      value: course.tipo_de_curso,
    };
  });

  filterOptions.unshift({
    name: "Todos os cursos",
    value: "Todos" as any,
  });

  const options = Array.from(
    new Map(filterOptions.map((item) => [item.value, item])).values()
  );

  const [selectedFilter, setSelectedFilter] = useState(options[0]);

  function createCourseLink(course: Simplify<CursosDocumentDataCursosItem>) {
    return `/inscricao/${course.codigo}`;
  }

  //Filtrar cursos de acordo com a opção de filtro selecionado
  const filteredCourses = cursos.cursos?.filter((course) => {
    if (selectedFilter.value === ("Todos" as any)) {
      return course;
    } else {
      return course.tipo_de_curso === selectedFilter.value;
    }
  });
  return (
    <section className="mt-10 md:mt-section_sm p-4 bg-fundo-lista-cursos text-texto-lista-cursos">
      <div className="container p-0 flex md:flex-row flex-col md:items-center gap-10">
        <div>
          <h2 className="text-2xl md:text-4xl font-semibold text-destaque-lista-cursos">
            Nossos cursos
          </h2>
          <p className="mt-3">
            Sempre disponível um curso que faz sentido para você e as suas
            necessidades.{" "}
            <b>
              Todos os cursos com emissão de certificado e homologados pelo
              SENATRAN
            </b>
          </p>
        </div>

        <div>
          <span className="text-sm">Filtrar por cursos</span>
          <Listbox value={selectedFilter} onChange={setSelectedFilter}>
            <div className="relative mt-1">
              <Listbox.Button className="relative md:min-w-96 w-full cursor-default rounded-lg bg-white py-4 pl-3 pr-10 text-left shadow-md focus:outline-none focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-primary/75 focus-visible:ring-offset-2 focus-visible:ring-primary sm:text-sm">
                <span className="block truncate">{selectedFilter.name}</span>
                <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                  <CaretDown size={32} />
                </span>
              </Listbox.Button>
              <Transition
                as={Fragment}
                leave="transition ease-in duration-100"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <Listbox.Options className="absolute z-[9999999] mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm">
                  {options.map((option, personIdx) => (
                    <Listbox.Option
                      key={personIdx}
                      className={({ active }) =>
                        `relative cursor-default select-none p-2 pr-4 ${
                          active
                            ? "bg-amber-100 text-gray-900"
                            : "text-gray-900"
                        }`
                      }
                      value={option}
                    >
                      {({ selected }) => (
                        <>
                          <span
                            className={`block truncate ${
                              selected ? "font-medium" : "font-normal"
                            }`}
                          >
                            {option.name}
                          </span>
                          {selected ? (
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-amber-600">
                              <Check className="h-5 w-5" aria-hidden="true" />
                            </span>
                          ) : null}
                        </>
                      )}
                    </Listbox.Option>
                  ))}
                </Listbox.Options>
              </Transition>
            </div>
          </Listbox>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 container p-0 mt-10 md:mt-section_sm">
        {Boolean(filteredCourses?.length) ? (
          filteredCourses?.map((course, index) => (
            <CourseCard
              key={index}
              title={course.nome || ""}
              price={course.price || 0}
              description={course.descricao || ""}
              url={
                isExternalReference
                  ? `${createCourseLink(course)}?external=${originalDomainOnPrismic}`
                  : `${createCourseLink(course)}`
              }
              image={course.imagem.url || ""}
            />
          ))
        ) : (
          <strong className="text-2xl block text-center mt-10">
            Nenhum curso encontrado
          </strong>
        )}
      </div>
    </section>
  );
};
