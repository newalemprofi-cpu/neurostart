"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:from-violet-500 hover:to-blue-500 shadow-[0_4px_24px_rgba(139,92,246,0.35)] hover:shadow-[0_4px_36px_rgba(139,92,246,0.55)] hover:scale-[1.03] active:scale-[0.97]",
        secondary:
          "border border-white/20 text-white/80 hover:bg-white/[0.07] hover:text-white hover:border-violet-500/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.1)]",
        ghost:
          "text-white/60 hover:text-white hover:bg-white/5",
        gold:
          "bg-gradient-to-r from-gold-500 to-gold-400 text-black font-bold hover:from-gold-400 hover:to-gold-300 shadow-lg shadow-gold-500/20 hover:scale-[1.02] active:scale-[0.98]",
      },
      size: {
        default: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-base",
        sm: "h-9 px-4 text-sm",
        xl: "h-16 px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
