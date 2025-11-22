"use client";
import React from "react";
import { CheckCircle, ClipboardText, FilePdf } from "phosphor-react";
import { useRouter } from "next/navigation";
import { CaretCircleLeft } from "phosphor-react";
import { IPagarmeResponse } from "@/@types/IPagarmeResponse";
import { copyToClipBoard } from "@/utils/copyToClipBoard";
import Image from "next/image";

export const ThankYouPix = ({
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
          login da plataforma de estudo será enviado para o{" "}
          <strong>E-mail</strong> cadastrado na compra
        </p>
      </div>

      <div className="py-5 md:px-5 flex flex-col gap-5">
        <strong className="text-lg">
          Faça o pagamento do PIX pelo seu aplicativo do banco
        </strong>

        <button
          onClick={() => copyToClipBoard(charges[0].last_transaction.qr_code)}
        >
          <p className="text-lg mb-1 text-left">Pix copie e cole:</p>
          <p className="text-sm text-gray-400 flex items-center gap-3">
            {charges[0].last_transaction.qr_code}
            <ClipboardText size={32} weight="light" />
          </p>
        </button>
        <div>
          <p className="text-lg mb-1">QR CODE:</p>
          <Image
            width={300}
            height={300}
            alt="QR CODE PIX"
            className="max-w-[300px] w-full"
            src={charges[0].last_transaction.qr_code_url}
          />
        </div>
      </div>
    </section>
  );
};
