import { CircleNotch } from "phosphor-react";
import React from "react";
import { ButtonProps } from "./ButtonProps.types";

export const Button = ({
  text,
  variant = "primary",
  href,
  padding = "10px",
  fontSize = "16px",
  isLoading,
  onClick,
  type,
  className,
}: ButtonProps) => {
  const variantColors = {
    primary: "bg-primary text-primary-text",
    secondary: "bg-secondary text-secondary-text",
    light: "text-primary",
    whatsapp: "bg-fundo-whatsapp text-texto-whatsapp",
  };

  return (
    <>
      {href ? (
        <a
          style={{ padding: padding, fontSize: fontSize }}
          className={`w-full p-3 rounded-md text-center font-medium flex items-center justify-center gap-2 ${
            variantColors[variant || "primary"]
          } ${className}`}
          href={href}
        >
          {text}
        </a>
      ) : (
        <button
          type={type || "button"}
          onClick={onClick}
          style={{ padding: padding, fontSize: fontSize }}
          className={`w-full p-3 rounded-md text-center font-medium flex items-center justify-center gap-2 ${
            variantColors[variant || "primary"]
          } ${className}`}
        >
          {text}
          {isLoading && <CircleNotch size={30} className="animate-spin" />}
        </button>
      )}
    </>
  );
};
