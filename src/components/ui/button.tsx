import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "quiet" | "danger";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  size?: ButtonSize;
  variant?: ButtonVariant;
};

export function Button({ className = "", size = "md", type = "button", variant = "primary", ...props }: ButtonProps) {
  return <button className={`button button--${variant} button--${size} ${className}`.trim()} type={type} {...props} />;
}

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  children: ReactNode;
  variant?: ButtonVariant;
};

export function IconButton({ children, className = "", label, type = "button", variant = "outline", ...props }: IconButtonProps) {
  return (
    <button aria-label={label} className={`icon-button button--${variant} ${className}`.trim()} type={type} {...props}>
      {children}
    </button>
  );
}
