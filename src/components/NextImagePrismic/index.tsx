"use client";
import { PrismicNextImage } from "@prismicio/next";
import { ImageField } from "@prismicio/types";
import React from "react";

interface IProps {
  image: ImageField<never>;
  className?: string;
}
export const NextImagePrismic = ({ image, className }: IProps) => {
  return <PrismicNextImage field={image} className={className} />;
};
