import { useRef } from "react";
import { Blocks, Headphones, Settings2, Wrench } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { WaterAtmosphere } from "@/components/water-atmosphere";
import { gsap, useGSAP } from "@/lib/gsap";

const benefits = [
  { icon: Blocks, title: "Solutions for Different Requirements", copy: "Residential, commercial and industrial options shaped around the application." },
  { icon: Wrench, title: "Professional Installation Support", copy: "Guidance from system selection through installation considerations." },
  { icon: Settings2, title: "Maintenance & After-Sales", copy: "Practical assistance for ongoing care and maintenance requirements." },
  { icon: Headphones, title: "Service Support Network", copy: "A clear point of contact when your purification system needs attention." },
];

export function WhySection() {
  const scope = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".why-heading", { y: 30, autoAlpha: 0, duration: 0.8, scrollTrigger: { trigger: scope.current, start: "top 72%" } });
      gsap.from(".benefit-line", { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "power2.inOut", scrollTrigger: { trigger: ".benefits-grid", start: "top 80%" } });
      gsap.from(".benefit", { y: 30, autoAlpha: 0, duration: 0.75, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".benefits-grid", start: "top 80%" } });
      gsap.from(".benefit-icon", { scale: 0.5, rotate: -12, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: "back.out(1.4)", scrollTrigger: { trigger: ".benefits-grid", start: "top 80%" } });
    });
    return () => media.revert();
  }, { scope });

  return (
    <section ref={scope} className="dark-section overflow-hidden py-20 lg:py-28">
      <WaterAtmosphere density={18} />
      <div className="water-orb absolute -left-48 top-0 size-[32rem] opacity-40" />
      <div className="section-shell relative">
        <div className="why-heading"><SectionHeading eyebrow="THE NATURAL LANKA APPROACH" title="Why Choose Natural Lanka Water Solutions?" description="Clear guidance, appropriate system selection and support that continues after installation." dark align="center" /></div>
        <div className="benefits-grid relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="benefit-line absolute left-0 right-0 top-7 hidden h-px bg-aqua/30 lg:block" />
          {benefits.map((benefit, index) => (
            <div key={benefit.title} className="benefit relative lg:px-3 lg:text-center">
              <div className="benefit-icon relative z-10 grid size-14 place-items-center rounded-full border border-aqua/35 bg-ocean text-aqua lg:mx-auto"><benefit.icon className="size-6" strokeWidth={1.4} /></div>
              <span className="mt-6 block text-[0.6rem] font-bold tracking-[0.2em] text-aqua">0{index + 1}</span>
              <h3 className="mt-3 text-lg font-extrabold leading-snug tracking-tight text-on-dark">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-6 text-on-dark-muted">{benefit.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
