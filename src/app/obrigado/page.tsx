"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle, ShoppingCart } from "phosphor-react";
import Link from "next/link";
import { currencyFormater } from "@/utils/currencyFormater";
import { Fallback } from "@/components/Fallback";

function ObrigadoPageContent() {
  const searchParams = useSearchParams();

  const order_id = searchParams?.get("order");
  const payment = searchParams?.get("payment");
  const course = searchParams?.get("course");
  const amount = searchParams?.get("amount");

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white rounded-md shadow-sm p-6 w-full max-w-[700px]">
        <div className="flex items-center gap-2">
          <CheckCircle size={30} weight="fill" color="#FFB804" />
          <h1 className="text-title text-3xl">Seu pedido foi confirmado!</h1>
        </div>
        <p className="text-title/80 mt-3 text-lg max-w-[600px]">
          Sua matrícula será realizada assim que o pagamento for aprovado e seu
          login será enviado para o <strong>E-mail</strong> cadastrado na compra
        </p>

        <div className="mt-10 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <ShoppingCart size={32} weight="regular" />
            <h3 className="font-medium text-2xl text-black/80">
              Resumo da compra
            </h3>
          </div>
          <ul className="flex flex-col gap-2 text-lg">
            <li>Curso: {course}</li>
            <li>Pedido: #{order_id}</li>
            <li>Valor: {currencyFormater(Number(amount))}</li>
            <li>Pago com: {payment}</li>
          </ul>
        </div>

        <Link
          href={"/"}
          className="bg-primary max-w-[200px] text-center w-full p-3 rounded-md block mt-10"
        >
          Voltar ao site
        </Link>
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<Fallback />}>
      <ObrigadoPageContent />
    </Suspense>
  );
}
