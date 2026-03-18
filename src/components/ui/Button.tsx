import type { ButtonHTMLAttributes } from "react";
import Link from "next/link";
import { cn } from "@/lib";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-foreground text-background hover:opacity-90",
  secondary:
    "bg-zinc-200 text-zinc-900 dark:bg-zinc-700 dark:text-zinc-100 hover:opacity-90",
  outline:
    "border-2 border-foreground bg-transparent hover:bg-foreground hover:text-background",
  ghost: "hover:bg-black/5 dark:hover:bg-white/5",
};

const baseStyles =
  "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition-colors disabled:opacity-50";

interface ButtonAsButton extends ButtonHTMLAttributes<HTMLButtonElement> {
  href?: never;
  variant?: ButtonVariant;
}

interface ButtonAsLink {
  href: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
}

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  className,
  variant = "primary",
  children,
  ...props
}: ButtonProps) {
  const styles = cn(baseStyles, variantStyles[variant], className);

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={styles}>
        {children}
      </Link>
    );
  }

  const { href: _h, ...buttonProps } = props as ButtonAsButton;
  return (
    <button type="button" className={styles} {...buttonProps}>
      {children}
    </button>
  );
}
