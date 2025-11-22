import {
  ConfiguracoesDoSiteDocumentData,
  ServicosDocumentData,
  Simplify,
} from "prismicio-types";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ServiceCard } from "@/components/ServiceCard";

type Props = Simplify<ConfiguracoesDoSiteDocumentData> & {
  servicos: Simplify<ServicosDocumentData>;
};

export const Services = (props: Props) => {

  if (!props.mostrar_servicos) return null;
  
  function generateOddBgColor(index: number) {
    const isOdd = index % 2 !== 0;
    if (isOdd) {
      return "bg-fundo-servicos-card-impar";
    } else {
      return "bg-fundo-servicos-card-par";
    }
  }
  function generateOddTextColor(index: number) {
    const isOdd = index % 2 !== 0;
    if (isOdd) {
      return "text-texto-servicos-card-impar";
    } else {
      return "text-texto-servicos-card-par";
    }
  }
  return (
    <section
      id="servicos"
      className={`py-16 bg-fundo-servicos text-texto-servicos`}
    >
      <div className="container p-0 flex flex-col">
        <div className={`text-center px-3`}>
          <strong className="subtitle text-destaque-servicos">Serviços</strong>
          <h2 className={`text-2xl md:text-4xl font-semibold`}>
            {props.titulo_servicos || "Facilidade e qualidade para você"}
          </h2>
          <div className="h-1 w-[96px] bg-destaque-servicos mx-auto my-4"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 grid-cols-1 items-center gap-5 md:mt-20 p-4 md:p-0">
          {props?.servicos?.servicos?.map((item, index) => (
            <ServiceCard
              key={item.codigo}
              item={item}
              cardTextColorClass={generateOddTextColor(index)}
              config={props}
              bgClass={generateOddBgColor(index)}
            />
          ))}
        </div>

        <div className="container flex justify-center px-4 mt-5">
          <div className="md:max-w-64 w-full">
            <WhatsAppLink
              numero_de_whatsapp={props.numero_de_whatsapp || ""}
              text="Dúvidas? Fale conosco!"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
