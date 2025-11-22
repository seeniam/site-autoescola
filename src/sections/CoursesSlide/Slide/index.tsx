"use client";
import { useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { ArrowCircleLeft, ArrowCircleRight, ArrowRight } from "phosphor-react";

import {
  ConfiguracoesDoSiteDocumentData,
  PaginaDeCursosDocumentData,
  Simplify,
} from "prismicio-types";
import { PrismicRichText } from "@prismicio/react";
import { NextLink } from "@/components/NextLink";

type Props = Simplify<PaginaDeCursosDocumentData> & {
  configs: Simplify<ConfiguracoesDoSiteDocumentData>;
};

export const Slide = (props: Props) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const [sliderRef, instanceRef] = useKeenSlider({
    mode: "snap",
    slides: {
      origin: "center",
      perView: 1,
      spacing: 10,
    },
    initial: 0,
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created() {
      setLoaded(true);
    },
  });
  return (
    <section className="relative md:max-w-[800px] text-center w-full h-full mx-auto">
      <div className="navigation-wrapper">
        <div ref={sliderRef} className="keen-slider rounded-lg">
          {props.slides.map((slide, index) => (
            <div
              key={index}
              className="keen-slider__slide min-w-max flex flex-col gap-5 items-center rounded-lg"
            >
              <strong className="text-2xl ">{slide.titulo}</strong>
              <div className=" text-center md:max-w-[70%] mx-auto">
                <PrismicRichText field={slide.descricao} />
              </div>

              <div
                className={`flex items-center gap-5 md:flex-row flex-col mt-10`}
              >
                <NextLink
                  href={slide.link.url || "#"}
                  className={`flex items-center gap-3 w-max`}
                >
                  Matricule-se <ArrowRight size={20} />
                </NextLink>
                <NextLink
                  variant="light"
                  href={`https://wa.me/55${props.configs.numero_de_whatsapp}?text=Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais`}
                >
                  Saiba mais
                </NextLink>
              </div>
            </div>
          ))}
          {loaded && instanceRef.current && (
            <>
              <button
                className="absolute bottom-[50%] left-0 group disabled:cursor-not-allowed"
                onClick={(e: any) =>
                  e.stopPropagation() || instanceRef.current?.prev()
                }
                disabled={currentSlide === 0}
              >
                <ArrowCircleLeft
                  className="fill-primary group-disabled:opacity-50"
                  weight="light"
                  size={40}
                />
              </button>
              <button
                className="absolute right-0 bottom-[50%] group disabled:cursor-not-allowed"
                onClick={(e: any) =>
                  e.stopPropagation() || instanceRef.current?.next()
                }
                disabled={
                  currentSlide ===
                  instanceRef?.current?.track.details.slides.length! - 1
                }
              >
                <ArrowCircleRight
                  className="fill-primary group-disabled:opacity-50"
                  weight="light"
                  size={40}
                />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
