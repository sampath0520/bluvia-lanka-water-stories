import { useRef } from "react";
import { Building2, Factory, House } from "lucide-react";

import aboutImage from "@/assets/about-nature.webp.asset.json";
import { ButtonLink } from "@/components/ui/button-link";
import { gsap, useGSAP } from "@/lib/gsap";

export function AboutSection() {
  const scope = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".about-image-mask", { clipPath: "inset(0 100% 0 0)", duration: 1.35, ease: "power3.inOut", scrollTrigger: { trigger: scope.current, start: "top 72%" } });
      gsap.from(".about-image", { scale: 1.14, duration: 1.8, ease: "power3.out", scrollTrigger: { trigger: scope.current, start: "top 72%" } });
      gsap.from(".about-reveal", { y: 34, autoAlpha: 0, duration: 0.85, stagger: 0.11, ease: "power3.out", scrollTrigger: { trigger: scope.current, start: "top 68%" } });
      gsap.to(".about-image", { yPercent: 5, ease: "none", scrollTrigger: { trigger: scope.current, start: "top bottom", end: "bottom top", scrub: 1 } });
    });
    return () => media.revert();
  }, { scope });

  return (
    <section ref={scope} id="about-natural-lanka" className="relative overflow-hidden bg-ice py-20 lg:py-32">
      <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full border border-aqua/20" />
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div className="about-image-mask relative overflow-hidden rounded-xl shadow-elegant">
          <div className="aspect-[4/3] overflow-hidden">
            <img src={aboutImage.url} alt="Mountain lake landscape illustrating a connection to natural water" width={1600} height={1067} loading="lazy" className="about-image size-full scale-105 object-cover" />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1 caustic-line" />
          <div className="glass-dark absolute bottom-5 left-5 rounded-md px-4 py-3 text-xs font-semibold text-on-dark sm:bottom-7 sm:left-7">Water, thoughtfully managed.</div>
        </div>
        <div>
          <span className="about-reveal eyebrow eyebrow-dark">ABOUT NATURAL LANKA</span>
          <h2 className="about-reveal mt-5 text-3xl font-extrabold leading-[1.08] tracking-[-0.045em] text-foreground sm:text-4xl lg:text-[3.15rem]">Water Solutions Designed for Better Living.</h2>
          <p className="about-reveal mt-6 text-sm leading-7 text-slate sm:text-base">Natural Lanka Water Solutions delivers water purification solutions for residential, commercial and industrial requirements. From product selection to installation and after-sales support, we help customers find the right solution for their water needs.</p>
          <div className="about-reveal mt-8 grid grid-cols-3 gap-3 border-y border-border py-5">
            {[{ icon: House, label: "Residential" }, { icon: Building2, label: "Commercial" }, { icon: Factory, label: "Industrial" }].map((item) => <div key={item.label} className="flex flex-col gap-2 sm:flex-row sm:items-center"><item.icon className="size-5 text-ocean" strokeWidth={1.5} /><span className="text-[0.68rem] font-bold uppercase tracking-wider text-foreground sm:text-xs">{item.label}</span></div>)}
          </div>
          <div className="about-reveal mt-8"><ButtonLink to="/about" variant="dark">Discover Our Company</ButtonLink></div>
        </div>
      </div>
    </section>
  );
}
