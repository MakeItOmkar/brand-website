import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/cn";

const controlClassName =
  "w-full rounded-[0.75rem] border border-[#494454] bg-[#0A0A0A] px-3 text-foreground shadow-sm outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground hover:border-[rgba(208,188,255,0.4)] focus:border-[#d0bcff] focus:shadow-[0_0_0_2px_rgba(208,188,255,0.25)] disabled:cursor-not-allowed disabled:opacity-50";

export function Input({ className, type = "text", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input type={type} className={cn(controlClassName, "min-h-10", className)} {...props} />;
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(controlClassName, "min-h-28 py-2.5", className)} {...props} />;
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(controlClassName, "min-h-10 appearance-none", className)} {...props}>
      {children}
    </select>
  );
}
