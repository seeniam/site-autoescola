"use client";

import { WhatsappLogo } from "phosphor-react";
import { NextLink } from "../NextLink";

interface IProps {
  numero_de_whatsapp: string;
  text?: string;
  className?: string;
}
export const WhatsAppLink = ({
  numero_de_whatsapp,
  text,
  className,
}: IProps) => {
  return (
    <NextLink
      href={`https://wa.me/55${numero_de_whatsapp}?text=Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais`}
      className={`flex items-center gap-3 w-full ${className}`}
      variant="whatsapp"
    >
      <WhatsappLogo size={20} />
      {text || "Fale conosco"}
    </NextLink>
  );
};
