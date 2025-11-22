import { ThankYouCreditCard } from "@/components/ThanYouCreditCard";
import { ThankYouBillet } from "@/components/ThankYouBillet";
import { ThankYouPix } from "@/components/ThankYouPix";
import { Footer } from "@/sections/Footer/Footer";
import { IPagarmeResponse } from "@/@types/IPagarmeResponse";
import { api } from "@/services/api";
import Image from "next/image";

export default async function PurchasePage({ params }: any) {
  const { order_id } = params;

  const response = await api.get(`/pagarme-get-order/${order_id}`);
  const order: IPagarmeResponse = response.data.data;

  return (
    <main className="min-h-screen flex flex-col justify-between bg-gray-100">
      <div className="container mb-10 p-4">
        <Image
          src="/logo-dark.png"
          width={200}
          height={100}
          alt="logo ST Assessoria em Transporte"
        />
      </div>
      <div className="p-4">
        {order.charges[0].payment_method === "credit_card" && (
          <ThankYouCreditCard {...order} />
        )}
        {order.charges[0].payment_method === "boleto" && (
          <ThankYouBillet {...order} />
        )}
        {order.charges[0].payment_method === "pix" && (
          <ThankYouPix {...order} />
        )}
      </div>

      <div className="mt-auto">{/* <Footer /> */}</div>
    </main>
  );
}
