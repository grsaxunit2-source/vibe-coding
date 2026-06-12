import type { ButtonHTMLAttributes, ReactNode } from "react";
import { CircleNotch } from "@phosphor-icons/react/dist/ssr";

type Variant = "primary" | "neutral" | "outline";
type Size = "lg" | "md";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

const variantClass: Record<Variant, string> = {
  // POP Orange 주 CTA — 뷰포트당 하나만
  primary:
    "bg-brand text-on-brand hover:bg-brand-hover active:bg-brand-hover disabled:bg-surface-fill disabled:text-disabled-fg",
  neutral:
    "bg-surface-fill text-foreground hover:bg-[#eeeff1] active:bg-[#eeeff1] disabled:text-disabled-fg",
  outline:
    "bg-transparent text-foreground border border-hairline hover:bg-surface active:bg-surface disabled:text-disabled-fg",
};

const sizeClass: Record<Size, string> = {
  lg: "h-[52px] px-5 text-[1rem] rounded-md",
  md: "h-10 px-4 text-[0.875rem] rounded-sm",
};

export function Button({
  variant = "primary",
  size = "lg",
  loading = false,
  fullWidth = false,
  className = "",
  children,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={[
        "inline-flex items-center justify-center gap-2 font-bold leading-none",
        "transition-colors duration-150 select-none",
        "disabled:cursor-not-allowed",
        variantClass[variant],
        sizeClass[size],
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
      {...rest}
    >
      {loading && <CircleNotch size={18} weight="bold" className="animate-spin" />}
      {children}
    </button>
  );
}
