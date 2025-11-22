"use client";
import { Button } from "@/components/Button/Button";
import { Socials } from "@/components/Socials";
import { isDarkColor } from "@/utils/isDarkColor";
import { Clock, Envelope, MapPin, Phone } from "phosphor-react";
import { ConfiguracoesDoSiteDocumentData, Simplify } from "prismicio-types";

export const Location = (props: Simplify<ConfiguracoesDoSiteDocumentData>) => {
  return (
    <section className="py-16 bg-fundo-mapa text-texto-mapa">
      <h2 className="section_title text-center">
        {props.titulo_mapa || "Estamos próximo a você"}
      </h2>
      <div className="flex flex-wrap">
        {props.lista_de_contatos.map((item, index) => {
          const isLast = index === props.lista_de_contatos.length - 1;
          const isOdd = index % 2 !== 1;
          return (
            <div
              key={index}
              className={`rounded-md w-full
               ${isLast && isOdd ? "basis-full" : "xl:basis-1/2"}
             `}
            >
              <div className="min-h-96 mt-10 relative">
                {item.mapa_do_google_maps && (
                  <iframe
                    src={item.mapa_do_google_maps}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="md:min-h-full h-96 object-cover"
                  ></iframe>
                )}
                <Button
                  padding="8px"
                  className="max-w-96 w-full block absolute bottom-6 left-0 right-0 mx-auto"
                  text="Abrir no Google Maps"
                  href="https://maps.app.goo.gl/yaJgUgtZ36oGGqmQ9"
                />
              </div>

              <div className="container p-4">
                <div className="grid md:grid-cols-3 grid-cols-1 gap-7 md:mt-10">
                  <div>
                    <strong className="mb-3 block text-lg">Contato</strong>

                    <div className="flex items-center gap-3 mt-2">
                      <Phone size={25} />
                      <p className="">{item.telefone}</p>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <Envelope size={25} />
                      <p className="">{item.email}</p>
                    </div>
                  </div>

                  <div>
                    <strong className="mb-3 block text-lg">Onde estamos</strong>

                    <div className="flex items-center gap-3 mt-2">
                      <MapPin size={25} />
                      <p className="">{item.endereco}</p>
                    </div>
                  </div>

                  <div>
                    <strong className="mb-3 block text-lg">
                      Horário de funcionamento
                    </strong>

                    <div className="flex items-center gap-3 mt-2">
                      <Clock size={25} />
                      <p className="">
                        {item.horario_de_funcionamento ||
                          "Segunda à sexta: 8h-12h e 13h-18h Sábados: 8h-12h"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                  <strong className="font-semibold text-lg">
                    Nos siga nas redes sociais:
                  </strong>
                  <Socials
                    facebookLink={props.link_do_facebook || ""}
                    instagramLink={props.link_do_instagram || ""}
                    linkedinLink={props.link_do_linkedin || ""}
                    youtubeLink={props.link_do_youtube || ""}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
