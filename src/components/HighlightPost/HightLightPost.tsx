"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { PostProps } from "./PostProps.types";

export const HighlightPost = ({
  date,
  title,
  previewDescription,
  image,
  alt,
  url,
  tags,
}: PostProps) => {
  return (
    <Link
      href={url}
      className="h-[400px] rounded-lg lg:h-[800px] relative w-full shadow text-white overflow-hidden block"
    >
      {image && (
        <Image
          className="absolute object-cover w-full h-full"
          src={image}
          width={1280}
          height={1280}
          alt={alt}
        />
      )}
      <div className="h-full flex justify-end flex-col p-10 w-full z-10 relative post-card-shadow">
        <time dateTime={date} className="text-xs z-20">
          {new Date(date).toLocaleDateString("pt-BR")}
        </time>
        <strong className="text-lg lg:text-3xl z-20 my-2 font-semibold">
          {title}
        </strong>
        <p className="text-xs lg:text-sm z-20">{previewDescription}</p>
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
