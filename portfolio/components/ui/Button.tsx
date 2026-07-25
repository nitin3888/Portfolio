import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  href,
  variant = "primary",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-medium transition-all duration-300 ${
        variant === "primary"
          ? "bg-blue-600 hover:bg-blue-700 text-white"
          : "border border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white"
      }`}
    >
      {children}
    </Link>
  );
}