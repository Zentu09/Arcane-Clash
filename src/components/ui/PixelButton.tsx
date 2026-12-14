import type { ButtonHTMLAttributes } from "react";

export function PixelButton({ tone = "violet", className = "", ...props }:
  ButtonHTMLAttributes<HTMLButtonElement> & { tone?: "violet" | "cyan" | "gold" }) {
  return <button {...props} className={`px-btn ${tone} ${className}`} />;
}
