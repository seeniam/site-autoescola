"use client";
import React from "react";
import { CheckCircle, ClipboardText, FilePdf } from "phosphor-react";

import { useRouter } from "next/navigation";
import { CaretCircleLeft } from "phosphor-react";
import { IPagarmeResponse } from "@/@types/IPagarmeResponse";
import { copyToClipBoard } from "@/utils/copyToClipBoard";
import Image from "next/image";

export const ThankYouBillet = ({
  customer: { name },
  id,
  items,
  charges,
}: IPagarmeResponse) => {
  const router = useRouter();
  return (
    <section className="container max-w-7xl grid md:grid-cols-2 gap-5 items-center md:divide-x-2 divide-y-2 md:divide-y-0 divide-gray-300 bg-white rounded-md">
      <div className="flex flex-col gap-5 md:px-5">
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
          Sua matrícula será realizada assim que o pagamento for aprovado e seu
          login será enviado para o <strong>E-mail</strong> cadastrado na compra
        </p>
      </div>

      <div className="py-5 md:px-5 flex flex-col gap-5">
        <strong>Faça o pagamento do boleto pelo seu aplicativo do banco</strong>

        <button
          onClick={() => copyToClipBoard(charges[0].last_transaction.line)}
        >
          <p className="text-lg mb-1">Código de barras:</p>
          <p className="text-sm text-gray-400 flex items-center gap-3">
            {charges[0].last_transaction.line}
            <ClipboardText size={32} weight="light" />
          </p>
        </button>

        <div>
          <p className="text-lg mb-1">Código de barras:</p>
          <Image
            width={300}
            height={100}
            alt="Código de barras do boleto"
            className="max-w-full w-full h-[100px]"
            src={charges[0].last_transaction.barcode}
          />
        </div>

        <div>
          <a
            href={charges[0].last_transaction.pdf}
            download="pdf-boleto"
            rel="noreferrer"
            className="text-white bg-red-600 font-semibold w-full rounded-lg p-3 text-sm flex items-center gap-2 justify-center"
          >
            <FilePdf size={32} weight="light" />
            Baixar Boleto
          </a>
        </div>
      </div>
    </section>
  );
};
