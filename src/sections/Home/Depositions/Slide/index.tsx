"use client";
import { useEffect, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { ArrowCircleLeft, ArrowCircleRight, User } from "phosphor-react";

import StarRating from "@/components/StarRating";
import { ConfiguracoesDoSiteDocumentData, Simplify } from "prismicio-types";
import { isDarkColor } from "@/utils/isDarkColor";

export const Slide = (props: Simplify<ConfiguracoesDoSiteDocumentData>) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const [sliderRef, instanceRef] = useKeenSlider({
    mode: "snap",
    slides: {
      perView: 3,
      spacing: 10,
    },
    breakpoints: {
      "(max-width: 768px)": {
        slides: {
          origin: "center",
          perView: 1,
          spacing: 10,
        },
      },
    },
    initial: 0,
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created() {
      setLoaded(true);
    },
  });

  // Adicione esse useEffect após o useKeenSlider
  useEffect(() => {
    if (!loaded || !instanceRef.current || isHovered) return;

    const interval = setInterval(() => {
      instanceRef.current?.next();
    }, 5000);

    return () => {
      clearInterval(interval);
    };
  }, [loaded, instanceRef, isHovered]);

  return (
    <section className="relative container w-full h-full mt-20 mx-auto">
      <div className="navigation-wrapper">
        <div
          ref={sliderRef}
          className="keen-slider rounded-lg !overflow-visible"
        >
          {props.depoimentos.map((depoiment, index) => (
            <div
              key={index}
              className={`keen-slider__slide flex flex-col gap-5 rounded-lg p-7 bg-fundo-card-depoimentos text-texto-card-depoimentos shadow-sm`}
            >
              <header className="flex items-center justify-between gap-2">
                <StarRating rating={depoiment.avaliacao || 5} />

                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M21.8055 10.0415H21V10H12V14H17.6515C16.827 16.3285 14.6115 18 12 18C8.6865 18 6 15.3135 6 12C6 8.6865 8.6865 6 12 6C13.5295 6 14.921 6.577 15.9805 7.5195L18.809 4.691C17.023 3.0265 14.634 2 12 2C6.4775 2 2 6.4775 2 12C2 17.5225 6.4775 22 12 22C17.5225 22 22 17.5225 22 12C22 11.3295 21.931 10.675 21.8055 10.0415Z"
                    fill="#898989"
                  />
                  <path
                    d="M3.15295 7.3455L6.43845 9.755C7.32745 7.554 9.48045 6 12 6C13.5295 6 14.921 6.577 15.9805 7.5195L18.809 4.691C17.023 3.0265 14.634 2 12 2C8.15895 2 4.82795 4.1685 3.15295 7.3455Z"
                    fill="#FF3D00"
                  />
                  <path
                    d="M12 22.0001C14.583 22.0001 16.93 21.0116 18.7045 19.4041L15.6095 16.7851C14.572 17.5746 13.3038 18.0015 12 18.0001C9.39903 18.0001 7.19053 16.3416 6.35853 14.0271L3.09753 16.5396C4.75253 19.7781 8.11353 22.0001 12 22.0001Z"
                    fill="#C5C5C5"
                  />
                  <path
                    d="M21.8055 10.0415H21V10H12V14H17.6515C17.2571 15.1082 16.5467 16.0766 15.608 16.7855L15.6095 16.7845L18.7045 19.4035C18.4855 19.6025 22 17 22 12C22 11.3295 21.931 10.675 21.8055 10.0415Z"
                    fill="#1976D2"
                  />
                </svg>
              </header>
              <p>{depoiment.comentario}</p>
              <strong>{depoiment.nome}</strong>
            </div>
          ))}
          {/* {loaded && instanceRef.current && (
            <>
              <button
                className="absolute top-0 bottom-0 left-0 group disabled:cursor-not-allowed"
                onClick={(e: any) =>
                  e.stopPropagation() || instanceRef.current?.prev()
                }
                disabled={currentSlide === 0}
              >
                <ArrowCircleLeft
                  className="fill-[#720285] group-disabled:opacity-50"
                  weight="light"
                  size={40}
                />
              </button>
              <button
                className="absolute right-0 top-0 bottom-0 group disabled:cursor-not-allowed"
                onClick={(e: any) =>
                  e.stopPropagation() || instanceRef.current?.next()
                }
                disabled={
                  currentSlide ===
                  instanceRef?.current?.track.details.slides.length! - 1
                }
              >
                <ArrowCircleRight
                  className="fill-[#720285] group-disabled:opacity-50"
                  weight="light"
                  size={40}
                />
              </button>
            </>
          )} */}
        </div>
      </div>
    </section>
  );
};
