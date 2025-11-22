"use client";
import { NextLink } from "@/components/NextLink";
import Image from "next/image";
import { ArrowRight } from "phosphor-react";
import React from "react";

interface IProps {
  title: string;
  services: IService[];
  image: string;
  href: string;
  className?: string;
  buttonClassName?: string;
}

interface IService {
  id: number;
  title: string;
}
[];
export const ServiceItem = ({
  title,
  image,
  services,
  href,
  className,
  buttonClassName,
}: IProps) => {
  return (
    <div
      className={`rounded-md p-7 flex md:odd:flex-row md:even:flex-row-reverse flex-col gap-20 md:gap-80 justify-center md:items-center ${className}`}
    >
      <div className="flex flex-col gap-10">
        <strong className="md:text-4xl text-3xl font-medium">{title}</strong>
        <ul className=" flex flex-col gap-3">
          {services.map((service) => (
            <li key={service.id}>- {service.title}</li>
          ))}
        </ul>
        <NextLink
          href={href}
          className={`flex items-center gap-3 w-max ${buttonClassName}`}
        >
          Saiba mais <ArrowRight size={20} />
        </NextLink>
      </div>

      <div>
        <Image
          className="rounded-md"
          src={image}
          width={500}
          height={500}
          alt=""
        />
      </div>
    </div>
  );
};
