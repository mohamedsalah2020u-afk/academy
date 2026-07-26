import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "gold" | "blue" | "danger";
};

export default function Button({
  variant = "gold",
  children,
  className = "",
  ...props
}: ButtonProps) {
  let styles = "";

  if (variant === "gold") {
    styles = "bg-[#D4AF37] text-[#07182F]";
  }

  if (variant === "blue") {
    styles = "bg-[#143B75] text-white";
  }

  if (variant === "danger") {
    styles = "bg-red-600 text-white";
  }

  return (
    <button
      {...props}
      className={`rounded-xl px-5 py-3 font-bold transition hover:opacity-90 ${styles} ${className}`}
    >
      {children}
    </button>
  );
}