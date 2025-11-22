import { NextLink } from "@/components/NextLink";
import { currencyFormater } from "@/utils/currencyFormater";
import Image from "next/image";
import React from "react";

interface IProps {
  title: string;
  price: number;
  description: string;
  url: string;
  image: string;
}
export const CourseCard = ({
  description,
  title,
  url,
  price,
  image,
}: IProps) => {
  return (
    <div className="relative overflow-hidden min-h-[500px] bg-white rounded-md">
      <Image
        width={400}
        height={400}
        className="absolute rounded-lg w-full h-full mx-auto object-cover group-hover:scale-110 transition-all"
        src={image}
        alt="Imagem do curso"
      />
      <div className="w-full flex flex-col gap-5 justify-end min-h-[500px] card-shadow p-6 relative z-10 rounded-b-lg h-full">
        <strong className="text-xl font-medium text-white">{title}</strong>
        <p className="text-3xl font-bold text-primary">
          {currencyFormater(price || 0)}
        </p>
        <p className="text-white mt-4 line-clamp-2">{description}</p>
        <NextLink href={url}>Matricule-se</NextLink>
      </div>
    </div>
  );
};
