import { Link } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const buttonStyles = cva(
  "group inline-flex min-h-12 items-center justify-center gap-3 rounded-md px-6 text-sm font-bold tracking-tight transition-all duration-300 focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-aqua hover:bg-aqua-bright hover:-translate-y-0.5",
        outline: "border border-platinum/60 bg-transparent text-on-dark hover:border-aqua hover:bg-aqua/10",
        dark: "bg-navy text-on-dark hover:bg-ocean hover:-translate-y-0.5",
        light: "bg-background text-foreground shadow-elegant hover:bg-ice hover:-translate-y-0.5",
        ghost: "min-h-auto justify-start rounded-none px-0 text-foreground hover:text-ocean",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonLinkProps = VariantProps<typeof buttonStyles> & {
  to: "/" | "/about" | "/bluvia" | "/solutions" | "/products" | "/service" | "/projects" | "/contact" | "/solutions/home" | "/solutions/commercial" | "/solutions/industrial" | "/solutions/bottled-water" | "/products/bluvia-500";
  children: ReactNode;
  className?: string;
  arrow?: boolean;
};

export function ButtonLink({ to, children, className, variant, arrow = true }: ButtonLinkProps) {
  return (
    <Link to={to} className={cn(buttonStyles({ variant }), className)}>
      <span className="inline-flex items-center gap-3">{children}</span>
      {arrow ? <ArrowUpRight className="link-arrow size-4" aria-hidden="true" /> : null}
    </Link>
  );
}
