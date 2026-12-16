import { Button } from "@/components/ui/button";
import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { products } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const positions = { left: "object-[20%_center]", center: "object-center", right: "object-[80%_center]" };

export function ProductsSection() {
  const scope = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) => track.current?.scrollBy({ left: direction * Math.min(380, window.innerWidth * 0.82), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".products-heading", { y: 30, autoAlpha: 0, duration: 0.8, scrollTrigger: { trigger: scope.current, start: "top 74%" } });
      gsap.from(".product-card", { y: 45, autoAlpha: 0, duration: 0.85, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: track.current, start: "top 82%" } });
    });
    return () => media.revert();
  }, { scope });

  return (
    <section ref={scope} className="overflow-hidden bg-ice py-20 lg:py-32">
      <div className="section-shell">
        <div className="products-heading flex items-end justify-between gap-6">
          <SectionHeading eyebrow="FEATURED SYSTEMS" title="Featured Products — BLUVIA Series" description="High-performance water purification systems designed for different capacity requirements." />
          <div className="hidden shrink-0 gap-2 sm:flex lg:hidden">
            <Button variant="outline" type="button" onClick={() => scroll(-1)} aria-label="Previous products" className="grid size-11 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-aqua hover:text-ocean"><ArrowLeft className="size-4" /></Button>
            <Button variant="outline" type="button" onClick={() => scroll(1)} aria-label="Next products" className="grid size-11 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-aqua hover:text-ocean"><ArrowRight className="size-4" /></Button>
          </div>
        </div>
      </div>
      <div ref={track} className="section-shell mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 [scrollbar-width:thin] lg:grid lg:grid-cols-3 lg:overflow-visible">
        {products.map((product) => (
          <article key={product.name} className="product-card group flex w-[82vw] max-w-[23rem] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-border bg-card shadow-elegant sm:w-[22rem] lg:w-auto lg:max-w-none">
            <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
              <img src={product.image} alt={`${product.name} purification system, illustrative product configuration`} width={1472} height={1104} loading="lazy" className={cn("product-image size-full object-contain", positions[product.position])} />
              <span className="absolute left-4 top-4 rounded-full bg-navy px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-wider text-on-dark">{product.badge}</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-slate">{product.capacity}</p>
              <h3 className="mt-3 text-xl font-extrabold tracking-tight text-foreground">{product.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate">{product.description}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                <Link to={product.href} className="inline-flex items-center gap-2 text-xs font-bold text-foreground transition-colors hover:text-ocean">{product.href === "/contact" ? "Contact for specifications" : "View Details"}<ArrowUpRight className="link-arrow size-4 text-ocean" /></Link>
                <ButtonLink to="/contact" variant="ghost" className="text-xs text-ocean">Request a Quote</ButtonLink>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="section-shell mt-5 flex items-center justify-between sm:hidden"><Link to="/products" className="text-xs font-bold text-ocean">View all products</Link><div className="flex gap-2"><Button variant="outline" type="button" onClick={() => scroll(-1)} aria-label="Previous products" className="grid size-10 place-items-center rounded-full border border-border bg-background"><ArrowLeft className="size-4" /></Button><Button variant="outline" type="button" onClick={() => scroll(1)} aria-label="Next products" className="grid size-10 place-items-center rounded-full border border-border bg-background"><ArrowRight className="size-4" /></Button></div></div>
    </section>
  );
}
