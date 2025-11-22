import Image from "next/image";
import Link from "next/link";
import React from "react";
import { AsideProps } from "./AsideProps.types";

export const AsidePost = ({
  image,
  url,
  alt,
  title,
  date,
  tags,
}: AsideProps) => {
  return (
    <Link href={url} className="flex flex-col gap-3 shadow p-4">
      <Image
        className="object-cover w-full h-[300px]"
        src={image}
        width={1280}
        height={1280}
        alt={alt}
      />
      <div className="flex flex-col gap-2">
        <span className="text-xs text-title">
          {new Date(date).toLocaleDateString("pt-BR")}
        </span>
        <strong className="text-title text-lg font-semibold">{title}</strong>
        <div className="flex gap-2 mt-4">
          {tags.map((tag: string) => (
            <span
              key={tag}
              className="bg-gray-200 relative z-10 text-gray-900 text-xs px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};
