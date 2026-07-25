import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  download?: boolean;
}

export default function Button({
  children,
  href,
  variant = "primary",
  download = false,
}: ButtonProps) {
  const className = `inline-flex items-center justify-center rounded-full px-6 py-3 font-medium transition-all duration-300 ${
    variant === "primary"
      ? "bg-blue-600 hover:bg-blue-700 text-white"
      : "border border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white"
  }`;

  // Download button
  if (download) {
    return (
      <a href={href} download className={className}>
        {children}
      </a>
    );
  }

  // Section links like #projects
  if (href.startsWith("#")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  // Normal page navigation
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}