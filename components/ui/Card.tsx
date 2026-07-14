import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`
      rounded-3xl
      border
      border-white/10
      bg-white/[0.04]
      backdrop-blur-xl
      transition-all
      duration-300
      hover:border-blue-500/50
      hover:-translate-y-1
      ${className}
      `}
    >
      {children}
    </div>
  );
}