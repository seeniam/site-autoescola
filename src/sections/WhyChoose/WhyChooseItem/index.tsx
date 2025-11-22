import Link from "next/link";
import { ArrowRight } from "phosphor-react";
import React from "react";

interface IProps {
  icon: React.ReactNode;
  link_url: string;
  title: string;
  description: string;
}
export const WhyChooseItem = ({
  icon,
  link_url,
  title,
  description,
}: IProps) => {
  return (
    <div className="flex flex-col gap-5">
      <div className="bg-secondary/10 text-secondary flex items-center justify-center w-12 h-12 rounded-md">
        {icon}
      </div>
      <div>
        <strong className="text-secondary text-2xl">{title}</strong>
        <p className="mt-2 md:max-w-[70%] text-gray-600">{description}</p>
      </div>
      <Link href={link_url} className="text-secondary flex items-center gap-3">
        Saiba mais <ArrowRight size={20} />
      </Link>
    </div>
  );
};
