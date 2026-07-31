import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/lib/cn";

const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-bold transition-[transform,background-color,color,box-shadow] duration-200 outline-none focus-visible:ring-3 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-45 active:translate-y-0.5 active:shadow-none",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--primary)] text-[#2b211c] shadow-[0_4px_0_rgba(0,0,0,.22)] hover:bg-[var(--primary-strong)]",
        secondary:
          "bg-[var(--secondary)] text-[#33251f] shadow-[0_3px_0_rgba(0,0,0,.18)] hover:bg-[var(--secondary-strong)]",
        ghost:
          "bg-transparent text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--foreground)]",
        outline:
          "border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] shadow-[0_3px_0_rgba(0,0,0,.14)] hover:bg-[var(--surface-subtle)]",
      },
      size: {
        default: "min-h-14",
        sm: "min-h-10 rounded-xl px-4 text-sm",
        icon: "size-11 rounded-full p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({
  className,
  variant,
  size,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
