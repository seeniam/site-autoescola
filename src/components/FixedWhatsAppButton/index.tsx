"use client";
import { removeMask } from "@/utils/removeMask";
import Image from "next/image";

interface IProps {
  number: string;
  bottom?: string;
}
export const FixedWhatsAppButton = ({ number, bottom = "84px" }: IProps) => {
  const clearNumber = removeMask(number);
  return (
    <div
      style={{ position: "fixed", bottom: bottom, right: "20px", zIndex: "1" }}
    >
      <a
        href={`https://wa.me/55${clearNumber}?text=Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais`}
      >
        <Image
          className="max-w-[60px]"
          src={"/whatsapp.png"}
          width={60}
          height={60}
          alt="Whatsapp logo"
        />
      </a>
    </div>
  );
};
