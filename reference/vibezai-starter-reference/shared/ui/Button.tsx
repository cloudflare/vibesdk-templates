import type { ReactNode } from "react";
import { Link } from "react-router";

type ButtonKind = "primary" | "secondary" | "danger";

interface ButtonLinkProps {
  to: string;
  kind?: ButtonKind;
  children: ReactNode;
}

interface ButtonProps {
  kind?: ButtonKind;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  children: ReactNode;
}

export function ButtonLink({ to, kind = "secondary", children }: ButtonLinkProps) {
  return (
    <Link className={`button ${kind}`} to={to}>
      {children}
    </Link>
  );
}

export function Button({ kind = "secondary", type = "button", disabled, onClick, children }: ButtonProps) {
  return (
    <button className={`button ${kind}`} type={type} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
