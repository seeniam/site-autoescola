"use client";
import { Spinner } from "phosphor-react";

export default function Page() {
  return (
    <>
      <main className="flex flex-col items-center justify-center bg-green-50">
        <div className="rounded-md shadow-sm p-6 w-full max-w-[700px]">
          <div className="flex items-center gap-2">
            <h1 className="text-title text-xl">
              Estamos verificando o seu cartão
            </h1>
          </div>
          <p className="text-title/80 mt-3 max-w-[600px]">
            O pagamento vai prosseguir automaticamente quando seu cartão for
            verificado
          </p>

          <p className="p-4 rounded-md text-lg bg-green-600 text-white flex items-center gap-3 mt-10">
            Aguarde alguns instantes
            <Spinner className="animate-spin" size={20} />
          </p>
        </div>
      </main>
    </>
  );
}
