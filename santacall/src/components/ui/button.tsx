"use client";

import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "destructive"
  | "outline";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-red-600 text-white hover:bg-red-500 focus-visible:outline-red-500 shadow-sm",
  secondary:
    "bg-white text-gray-900 hover:bg-gray-50 border border-gray-200 focus-visible:outline-gray-300",
  ghost: "bg-transparent text-gray-900 hover:bg-gray-100",
  destructive:
    "bg-black text-white hover:bg-gray-900 focus-visible:outline-gray-900",
  outline:
    "border border-gray-300 text-gray-900 hover:bg-gray-50 focus-visible:outline-gray-300",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  isLoading?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", isLoading, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(baseStyles, variantStyles[variant], className)}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? "Chargement..." : children}
    </button>
  )
);

Button.displayName = "Button";
