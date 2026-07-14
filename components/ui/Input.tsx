import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {}

export default function Input({
  className = "",
  ...props
}: Props) {
  return (
    <input
      {...props}
      className={`
      h-12
      w-full
      rounded-xl
      border
      border-white/10
      bg-[#0B1020]
      px-4
      text-white
      placeholder:text-gray-500
      outline-none
      transition
      focus:border-blue-500
      ${className}
      `}
    />
  );
}