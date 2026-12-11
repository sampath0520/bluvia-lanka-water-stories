import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("reveal-group max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <span className={cn("eyebrow", !dark && "eyebrow-dark")}>{eyebrow}</span>
      <h2 className={cn("mt-5 text-3xl font-extrabold leading-[1.08] tracking-[-0.045em] text-balance sm:text-4xl lg:text-[3.25rem]", dark ? "text-on-dark" : "text-foreground")}>{title}</h2>
      {description ? <p className={cn("mt-5 max-w-2xl text-sm leading-7 sm:text-base", align === "center" && "mx-auto", dark ? "text-on-dark-muted" : "text-slate")}>{description}</p> : null}
    </div>
  );
}
