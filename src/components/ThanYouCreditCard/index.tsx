"use client";
import React from "react";
import { CheckCircle } from "phosphor-react";
import { useRouter } from "next/navigation";
import { CaretCircleLeft } from "phosphor-react";
import { IPagarmeResponse } from "@/@types/IPagarmeResponse";

export const ThankYouCreditCard = ({
  customer: { name },
  id,
  items,
}: IPagarmeResponse) => {
  const router = useRouter();
  return (
    <section className="container max-w-7xl gap-5 items-center m-auto md:divide-x-2 divide-y-2 divide-gray-300 bg-white rounded-md">
      <div className="flex flex-col gap-5 py-5 md:px-5">
        <div className="mb-5">
          <button
            className="flex gap-1 items-center text-[#1b1b1b] font-semibold text-lg mb-4"
            type="button"
            onClick={() => router.push("/")}
          >
            <CaretCircleLeft color="#1b1b1b" size={32} weight="fill" />
            Voltar para o site
          </button>
        </div>
        <h1 className="text-title md:text-xl flex items-center gap-2">
          <CheckCircle size={25} weight="fill" color="#FFB804" />
          Parabéns pela compra {name}
        </h1>
        <p className="text-gray-600">Código da transação: {id}</p>
        <p className="text-gray-600 text-sm">
          Sua matrícula será realizada e seu login será enviado para o{" "}
          <strong>E-mail</strong> cadastrado na compra
        </p>
      </div>
    </section>
  );
};
