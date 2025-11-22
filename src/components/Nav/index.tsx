"use client";
import { Menu, Transition, Disclosure } from "@headlessui/react";
import { PrismicNextImage } from "@prismicio/next";
import Link from "next/link";
import { CaretDown, List, X } from "phosphor-react";
import {
  ConfiguracoesDoSiteDocumentData,
  ServicosDocumentData,
  ServicosDocumentDataServicosItem,
  Simplify,
} from "prismicio-types";
import React, { Fragment } from "react";

type Props = Simplify<ConfiguracoesDoSiteDocumentData> & {
  servicos: Simplify<ServicosDocumentData>;
};

export const Nav = (props: Props) => {
  function generateLink(service: Simplify<ServicosDocumentDataServicosItem>) {
    return `/cnh/${service.codigo}`;
  }

  const originalDomainOnPrismic = props.dominio_do_site as string;
  const currentUrl =
    typeof window !== "undefined" ? window.location.origin : "";

  //Verificar se o link cadastrado no Prismic é diferente do dominio atual
  const isExternalReference =
    originalDomainOnPrismic && currentUrl !== originalDomainOnPrismic;

  return (
    <div className={`bg-fundo-navbar p-4 text-texto-navbar`}>
      <Disclosure as="nav" className="container">
        {({ open }) => (
          <>
            {/* Top bar */}
            <div className="flex items-center justify-between gap-10">
              <div className="flex items-center gap-10">
                <Link
                  href={isExternalReference ? originalDomainOnPrismic : "/"}
                >
                  <PrismicNextImage field={props.logo} />
                </Link>

                {!isExternalReference && (
                  <>
                    {/* Desktop menu */}
                    <ul className="hidden xl:flex items-center gap-10">
                      <li>
                        <Link href="/">Início</Link>
                      </li>
                      {props.mostrar_servicos && (
                        <li>
                          <Menu as="div" className="relative inline-block text-left"
                          >
                            <div>
                              <Menu.Button className="inline-flex w-full justify-center rounded-md px-4 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75">
                                Serviços
                                <CaretDown
                                  className="-mr-1 ml-2 h-5 w-5"
                                  aria-hidden="true"
                                />
                              </Menu.Button>
                            </div>
                            <Transition
                              as={Fragment}
                              enter="transition ease-out duration-100"
                              enterFrom="transform opacity-0 scale-95"
                              enterTo="transform opacity-100 scale-100"
                              leave="transition ease-in duration-75"
                              leaveFrom="transform opacity-100 scale-100"
                              leaveTo="transform opacity-0 scale-95"
                            >
                              <Menu.Items
                                className={`bg-fundo-navbar text-texto-navbar absolute z-50 right-0 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md shadow-lg ring-1 ring-black/5 focus:outline-none`}
                              >
                                <div className="px-1 py-1 ">
                                  {props.servicos.servicos.map((item, i) => (
                                    <Menu.Item key={i}>
                                      {({ active }) => (
                                        <Link
                                          href={generateLink(item || "")}
                                          className={`group flex gap-2 w-full items-center rounded-md px-2 py-2 text-sm`}
                                        >
                                          {/* <AddressBook size={20} /> */}
                                          {item.nome}
                                        </Link>
                                      )}
                                    </Menu.Item>
                                  ))}
                                </div>
                              </Menu.Items>
                            </Transition>
                          </Menu>
                        </li>
                      )}
                      <li>
                        <Link className="text-sm" href="/cursos">
                          Cursos
                        </Link>
                      </li>
                      <li>
                        <Link className="text-sm" href="/#sobre">
                          Sobre
                        </Link>
                      </li>
                      <li>
                        <Link className="text-sm" href="/#depoimentos">
                          Depoimentos
                        </Link>
                      </li>
                      <li>
                        <Link className="text-sm" href="/#contato">
                          Contatos
                        </Link>
                      </li>
                      <li>
                        {props.blog_ativado && (
                          <Link
                            href="/blog"
                            className="p-2 rounded-md text-center text-sm"
                          >
                            Blog
                          </Link>
                        )}
                      </li>
                    </ul>
                  </>
                )}
              </div>

              {!isExternalReference && (
                <>
                  {/* Botões do lado direito */}
                  <div className="hidden xl:flex items-center gap-4">
                    <Link
                      href={`https://wa.me/55${props.numero_de_whatsapp}?text=Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais`}
                      className={`p-2 rounded-md bg-primary text-sm text-primary-text text-center`}
                    >
                      Fale Conosco
                    </Link>
                    {props.link_de_agendamento.text && (
                      <Link
                        className={`p-2 text-sm rounded-md bg-cor-fundo-botao-agendar text-cor-texto-botao-agendar text-center`}
                        target={props.link_de_agendamento.target || "_blank"}
                        href={props.link_de_agendamento.url}
                      >
                        {props.link_de_agendamento.text}
                      </Link>
                    )}
                  </div>

                  {/* Botão de menu mobile */}
                  <div className="xl:hidden">
                    <Disclosure.Button className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 focus:outline-none">
                      {open ? <X size={28} /> : <List size={28} />}
                    </Disclosure.Button>
                  </div>
                </>
              )}
            </div>

            {!isExternalReference && (
              <>
                {/* Menu Mobile */}
                <Disclosure.Panel className="md:hidden mt-4">
                  <ul className="flex flex-col gap-4">
                    <li>
                      <Link href="/">Início</Link>
                    </li>
                    {props.mostrar_servicos && (
                      <li>
                        <Menu as="div" className="relative">
                          <div>
                            <Menu.Button className="flex items-center gap-2 w-full rounded-md p-0 text-md  focus:outline-none focus-visible:ring-2">
                              Serviços
                              <CaretDown className="h-4 w-4" />
                            </Menu.Button>
                          </div>
                          <Transition
                            as={Fragment}
                            enter="transition ease-out duration-100"
                            enterFrom="transform opacity-0 scale-95"
                            enterTo="transform opacity-100 scale-100"
                            leave="transition ease-in duration-75"
                            leaveFrom="transform opacity-100 scale-100"
                            leaveTo="transform opacity-0 scale-95"
                          >
                            <Menu.Items
                              className={`z-40 mt-2 w-full origin-top divide-y divide-gray-100 rounded-md bg-fundo-navbar shadow-lg ring-1 ring-black/5 focus:outline-none text-texto-navbar`}
                            >
                              <div className="px-1 py-1 flex flex-col">
                                {props.servicos.servicos.map((item, i) => (
                                  <Menu.Item key={i}>
                                    {({ active }) => (
                                      <Link
                                        href={generateLink(item || "")}
                                        className={`group flex gap-2 w-full items-center rounded-md px-2 py-2 text-sm`}
                                      >
                                        {/* <AddressBook size={20} /> */}
                                        {item.nome}
                                      </Link>
                                    )}
                                  </Menu.Item>
                                ))}
                              </div>
                            </Menu.Items>
                          </Transition>
                        </Menu>
                      </li>
                    )}
                    <li>
                      <Link href="/cursos">Cursos</Link>
                    </li>
                    <li>
                      <Link href="/#sobre">Sobre</Link>
                    </li>
                    <li>
                      <Link href="/#depoimentos">Depoimentos</Link>
                    </li>
                    <li>
                      <Link href="/#contato">Contatos</Link>
                    </li>
                    {props.blog_ativado && (
                      <li>
                        <Link
                          href="/blog"
                          className="p-2 rounded-md text-center text-primary block"
                        >
                          Blog
                        </Link>
                      </li>
                    )}
                    <li>
                      <Link
                        href={`https://wa.me/55${props.numero_de_whatsapp}?text=Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais`}
                        className={`p-2 rounded-md bg-primary text-center block text-primary-text`}
                      >
                        Fale Conosco
                      </Link>
                    </li>
                    <li>
                      {props.link_de_agendamento.text && (
                        <Link
                          className={`p-2 block rounded-md bg-cor-fundo-botao-agendar text-cor-texto-botao-agendar text-center`}
                          target={props.link_de_agendamento.target || "_blank"}
                          href={props.link_de_agendamento.url}
                        >
                          {props.link_de_agendamento.text}
                        </Link>
                      )}
                    </li>
                  </ul>
                </Disclosure.Panel>
              </>
            )}
          </>
        )}
      </Disclosure>
    </div>
  );
};
