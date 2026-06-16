import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
          variant === "primary" &&
            "bg-black text-white hover:bg-gray-800 active:scale-[0.98]",
          variant === "secondary" &&
            "bg-beige text-black hover:bg-beige-dark",
          variant === "outline" &&
            "border border-gray-border bg-white text-black hover:bg-gray-light",
          variant === "ghost" &&
            "bg-transparent text-black hover:bg-gray-light",
          size === "sm" && "px-4 py-2 text-sm rounded-md",
          size === "md" && "px-6 py-2.5 text-sm rounded-md",
          size === "lg" && "px-8 py-3 text-base rounded-md",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
