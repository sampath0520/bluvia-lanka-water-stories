import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { solutions } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";

export function SolutionsSection() {
  const scope = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".solutions-heading", { y: 35, autoAlpha: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: scope.current, start: "top 72%" } });
      gsap.from(".solution-card", { y: 55, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".solutions-grid", start: "top 78%" } });
    });
    return () => media.revert();
  }, { scope });

  return (
    <section ref={scope} className="bg-background py-20 lg:py-32">
      <div className="section-shell">
        <div className="solutions-heading flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="WHAT WE DO" title="Complete Water Solutions for Every Need" description="From your home to large-scale industries, we provide water purification solutions designed around your requirements." />
          <ButtonLink to="/solutions" variant="ghost" className="shrink-0">View all solutions</ButtonLink>
        </div>
        <div className="solutions-grid mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution) => (
            <Link key={solution.href} to={solution.href} className="solution-card group relative min-h-[25rem] overflow-hidden rounded-lg bg-navy text-on-dark shadow-elegant focus-visible:outline-offset-4 lg:min-h-[29rem]">
              <img src={solution.image} alt={solution.alt} width={1000} height={667} loading="lazy" className="solution-image absolute inset-0 size-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 border-t border-on-dark/15 p-6">
                <div className="mb-5 flex items-center justify-between"><span className="text-[0.62rem] font-bold tracking-[0.2em] text-aqua">{solution.number}</span><span className="solution-arrow grid size-9 place-items-center rounded-full border border-on-dark/30"><ArrowUpRight className="size-4" /></span></div>
                <h3 className="text-xl font-extrabold leading-tight tracking-tight">{solution.title}</h3>
                <p className="mt-3 text-xs leading-5 text-on-dark-muted">{solution.copy}</p>
                <span className="sr-only">Explore {solution.title}</span>
              </div>
              <div className="absolute inset-0 rounded-lg border border-aqua/0 transition-colors duration-500 group-hover:border-aqua/60" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
