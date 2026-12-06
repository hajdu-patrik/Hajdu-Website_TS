import Link from "next/link";
import clsx from "clsx";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

const variantClasses = {
  primary: "bg-brand text-white shadow-sm shadow-brand/20 hover:bg-brand-hover",
  secondary: "border border-line bg-white text-ink hover:border-brand/40 hover:text-brand",
  dark: "bg-ink text-white shadow-sm hover:bg-slate-800",
} as const;

const sizeClasses = {
  sm: "min-h-10 px-4 py-2 text-xs",
  md: "min-h-12 px-5 py-3 text-xs",
  lg: "min-h-12 px-5 py-3.5 text-xs sm:min-h-13 sm:px-7 sm:text-sm",
} as const;

type ButtonVariant = keyof typeof variantClasses | "icon";
type ButtonSize = keyof typeof sizeClasses;

type ButtonStyleProps = Readonly<{
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}>;

type ButtonAsLinkProps = ButtonStyleProps &
  Readonly<{ href: string }> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type ButtonAsButtonProps = ButtonStyleProps &
  Readonly<{ href?: never }> &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

function buttonClassName({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: Omit<ButtonStyleProps, "children">): string {
  if (variant === "icon") {
    return clsx("btn-icon", className);
  }

  return clsx(
    "inline-flex items-center justify-center gap-2 rounded-xl text-center font-black tracking-wider uppercase transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60 sm:tracking-button",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    className,
  );
}

/** Renders a Next.js link for internal paths, a plain anchor for other URLs and a <button> without `href`. */
export function Button(props: ButtonAsLinkProps | ButtonAsButtonProps) {
  const { variant, size, fullWidth, className, children, ...rest } = props;
  const classes = buttonClassName({ variant, size, fullWidth, className });

  if (typeof rest.href === "string") {
    const { href, ...anchorProps } = rest as Omit<ButtonAsLinkProps, keyof ButtonStyleProps>;

    if (href.startsWith("/")) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { type = "button", ...buttonProps } = rest as Omit<ButtonAsButtonProps, keyof ButtonStyleProps>;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
