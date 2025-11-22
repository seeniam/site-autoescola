export type ButtonProps = {
  onClick?: () => void;
  text: string;
  variant?: "primary" | "secondary" | "light" | "whatsapp";
  href?: string;
  padding?: string;
  fontSize?: string;
  isLoading?: boolean;
  type?: "button" | "submit" | "reset" | undefined;
  className?: string;
};
