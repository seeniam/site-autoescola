import { useEffect } from "react";
import Script from "next/script";

const CheckoutFiserv = () => {
  useEffect(() => {
    // Certifique-se de que o script é carregado no lado do cliente
    if (typeof window !== "undefined") {
    }
  }, []);

  return (
    <>
      {/* O Script será carregado no client-side */}
      <Script
        src="https://esitef-homologacao.softwareexpress.com.br/js/esitefauthenticatepayment-1.0.min.js"
        strategy="afterInteractive" // ou 'lazyOnload' dependendo da necessidade
        onError={(e) => console.error("Erro ao carregar o script:", e)}
      />
    </>
  );
};

export default CheckoutFiserv;
