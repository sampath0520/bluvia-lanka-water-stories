import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, Phone, X, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { BrandLogo } from "@/components/brand-logo";
import { ButtonLink } from "@/components/ui/button-link";
import { contact, navigation, solutionLinks } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const close = (event: MouseEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) setDropdownOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", escape);
    };
  }, [dropdownOpen]);

  const active = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 border-b transition-all duration-500", scrolled || mobileOpen ? "border-on-dark/10 bg-navy/90 shadow-elegant backdrop-blur-xl" : "border-transparent bg-transparent")}>
      <div className="section-shell flex h-[4.75rem] items-center justify-between gap-5 lg:h-[5.25rem]">
        <BrandLogo />
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary navigation">
          {navigation.slice(0, 3).map((item) => (
            <Link key={item.href} to={item.href} className={cn("relative py-3 text-[0.76rem] font-semibold text-on-dark/85 transition-colors hover:text-aqua", active(item.href) && "text-aqua after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-aqua")}>{item.label}</Link>
          ))}
          <div ref={dropdownRef} className="relative" onMouseEnter={() => setDropdownOpen(true)} onMouseLeave={() => setDropdownOpen(false)}>
            <Button variant="ghost" type="button" aria-expanded={dropdownOpen} aria-haspopup="true" onClick={() => setDropdownOpen((value) => !value)} className={cn("flex items-center gap-1 py-3 text-[0.76rem] font-semibold text-on-dark/85 transition-colors hover:text-aqua", active("/solutions") && "text-aqua")}>
              Solutions <ChevronDown className={cn("size-3.5 transition-transform", dropdownOpen && "rotate-180")} aria-hidden="true" />
            </Button>
            <div className={cn("absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3 transition-all duration-300", dropdownOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0")}>
              <div className="glass-dark overflow-hidden rounded-lg p-2 shadow-elegant">
                <Link to="/solutions" className="flex items-center justify-between rounded-md px-4 py-3 text-xs font-bold text-on-dark transition-colors hover:bg-aqua/10 hover:text-aqua">All solutions <ArrowUpRight className="size-3.5" /></Link>
                {solutionLinks.map((item) => <Link key={item.href} to={item.href} className="block rounded-md px-4 py-3 text-xs text-on-dark-muted transition-colors hover:bg-aqua/10 hover:text-aqua">{item.label}</Link>)}
              </div>
            </div>
          </div>
          {navigation.slice(3).map((item) => (
            <Link key={item.href} to={item.href} className={cn("relative py-3 text-[0.76rem] font-semibold text-on-dark/85 transition-colors hover:text-aqua", active(item.href) && "text-aqua after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-aqua")}>{item.label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href={contact.phoneHref} className="flex items-center gap-2 rounded-md border border-on-dark/20 px-3 py-2.5 text-[0.72rem] font-semibold text-on-dark transition-colors hover:border-aqua hover:text-aqua"><Phone className="size-3.5 text-aqua" />{contact.phoneDisplay}</a>
          <ButtonLink to="/contact" className="min-h-10 px-4 text-xs" arrow={false}>Get a Quote</ButtonLink>
        </div>
        <Button variant="ghost" type="button" onClick={() => setMobileOpen((value) => !value)} aria-expanded={mobileOpen} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} className="grid size-11 place-items-center rounded-md border border-on-dark/20 text-on-dark xl:hidden">
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>
      <div className={cn("absolute inset-x-0 top-full z-40 h-[calc(100dvh-4.75rem)] bg-navy transition-all duration-500 xl:hidden", mobileOpen ? "visible translate-x-0 opacity-100" : "invisible translate-x-full opacity-0")}>
        <nav className="section-shell flex h-full flex-col overflow-y-auto py-8" aria-label="Mobile navigation">
          <div className="flex flex-col">
            {navigation.map((item, index) => (
              <Link key={item.href} to={item.href} className={cn("flex items-center justify-between border-b border-on-dark/10 py-4 text-xl font-bold text-on-dark", active(item.href) && "text-aqua")}><span><span className="mr-4 text-[0.65rem] font-medium text-aqua">0{index + 1}</span>{item.label}</span><ArrowUpRight className="size-4" /></Link>
            ))}
            <Link to="/solutions" className="flex items-center justify-between border-b border-on-dark/10 py-4 text-xl font-bold text-on-dark"><span><span className="mr-4 text-[0.65rem] font-medium text-aqua">08</span>Solutions</span><ArrowUpRight className="size-4" /></Link>
          </div>
          <div className="mt-8 grid gap-3 pb-8">
            <ButtonLink to="/contact">Get a Quote</ButtonLink>
            <a href={contact.phoneHref} className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-on-dark/20 text-sm font-semibold text-on-dark"><Phone className="size-4 text-aqua" />Call {contact.phoneDisplay}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
