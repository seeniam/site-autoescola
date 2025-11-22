"use client";
import { WhatsappLogo } from "phosphor-react";
import React from "react";
import { Props } from "./Props.types";
import { removeMask } from "@/utils/removeMask";

export const WhatsAppButton = ({ text, number }: Props) => {
  const clearNumber = removeMask(number);
  return (
    <a
      href={`https://api.whatsapp.com/send?phone=55${clearNumber}&text=Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais`}
      className="text-white w-full md:max-w-[280px] font-bold bg-dark-green p-2 rounded-md text-center flex gap-2 items-center justify-center"
    >
      <WhatsappLogo size={32} />
      {text}
    </a>
  );
};
