import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { IconArrow } from "./Icons";

type Variant = "primary" | "outline" | "light" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-charcoal text-ivory hover:bg-terra focus-visible:bg-terra",
  outline:
    "border border-charcoal/30 text-charcoal hover:border-terra hover:text-terra",
  light:
    "bg-ivory text-charcoal hover:bg-sand",
  ghost:
    "text-charcoal hover:text-terra underline-offset-8 hover:underline",
};

const sizeMap = {
  md: "px-8 py-3.5 text-[12px]",
  lg: "px-10 py-4 text-[13px]",
  sm: "px-5 py-2.5 text-[11px]",
};

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizeMap;
  to?: string;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  arrow?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  href,
  type = "button",
  onClick,
  className = "",
  arrow = false,
  disabled = false,
  ariaLabel,
}: ButtonProps) {
  const cls = `group/btn inline-flex items-center justify-center gap-3 uppercase tracking-[0.18em] font-medium transition-all duration-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${styles[variant]} ${sizeMap[size]} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <IconArrow
          width={15}
          height={15}
          className="transition-transform duration-300 group-hover/btn:translate-x-1.5"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className={cls}
        aria-label={ariaLabel}
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cls}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}
