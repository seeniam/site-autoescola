import React, { ReactNode } from "react";
import Link, { LinkProps } from "next/link";
import { isDarkColor } from "@/utils/isDarkColor";

interface CustomLinkProps extends LinkProps {
  variant?: "primary" | "secondary" | "light" | "whatsapp";
  children: ReactNode;
  className?: string;
  cor_primaria?: string;
}
export const NextLink = (props: CustomLinkProps) => {
  const variantColors = {
    primary: "bg-primary text-primary-text",
    secondary: "bg-secondary",
    light: "text-primary",
    whatsapp: "bg-fundo-whatsapp text-texto-whatsapp",
  };

  return (
    <Link
      {...props}
      className={`p-3 rounded-md text-center font-medium flex items-center justify-center gap-2 ${
        variantColors[props.variant || "primary"]
      } ${props.className}`}
    >
      {props.children}
    </Link>
  );
};
