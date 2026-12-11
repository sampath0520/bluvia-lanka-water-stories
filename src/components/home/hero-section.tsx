import { useRef } from "react";
import { ArrowDown, ArrowRight, Cog, Droplets, Headphones, ShieldCheck } from "lucide-react";

import heroImage from "@/assets/hero-ro-system.webp.asset.json";
import { ButtonLink } from "@/components/ui/button-link";
import { WaterAtmosphere } from "@/components/water-atmosphere";
import { gsap, useGSAP } from "@/lib/gsap";

const features = [
  { icon: Droplets, title: "Advanced", subtitle: "Filtration Technology" },
  { icon: ShieldCheck, title: "Safe & Healthy", subtitle: "Water Solutions" },
  { icon: Cog, title: "Reliable", subtitle: "& Long Lasting" },
  { icon: Headphones, title: "Islandwide", subtitle: "Service Support" },
];

export function HeroSection() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .from(".hero-background", { autoAlpha: 0, scale: 1.08, duration: 1.5 })
        .from(".hero-light", { autoAlpha: 0, scale: 0.65, duration: 1.8 }, 0.15)
        .from(".hero-product", { autoAlpha: 0, x: 70, scale: 1.04, duration: 1.5 }, 0.35)
        .from(".hero-eyebrow", { autoAlpha: 0, y: 18, duration: 0.7 }, 0.5)
        .from(".hero-title-line > span", { yPercent: 110, duration: 1.05, stagger: 0.12 }, 0.62)
        .from(".hero-copy", { autoAlpha: 0, y: 22, duration: 0.75 }, 1.05)
        .from(".hero-actions", { autoAlpha: 0, y: 18, duration: 0.7 }, 1.2)
        .from(".hero-feature", { autoAlpha: 0, y: 18, duration: 0.65, stagger: 0.08 }, 1.4)
        .from(".hero-scroll", { autoAlpha: 0, duration: 0.6 }, 1.9);

      gsap.to(".hero-product", { y: -10, duration: 4.5, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2.2 });
      gsap.to(".hero-content", {
        y: -55,
        autoAlpha: 0.3,
        ease: "none",
        scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: 0.8 },
      });
      gsap.to(".hero-product-wrap", {
        yPercent: 10,
        scale: 0.97,
        ease: "none",
        scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: 1 },
      });
    });
    return () => media.revert();
  }, { scope });

  return (
    <section ref={scope} className="dark-section relative min-h-[100svh] overflow-hidden" aria-labelledby="hero-title">
      <div className="hero-background absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,var(--ocean),var(--navy)_65%)]" />
      <div className="hero-product-wrap absolute inset-y-0 right-0 w-full lg:w-[61%]">
        <img src={heroImage.url} alt="BLUVIA reverse osmosis purification system surrounded by a sweeping arc of water" width={1152} height={1440} fetchPriority="high" className="hero-product hero-product-mask size-full object-cover object-center opacity-45 lg:opacity-100" />
      </div>
      <div className="hero-vignette pointer-events-none absolute inset-0" />
      <div className="hero-light water-orb pointer-events-none absolute right-[4%] top-[16%] size-[34rem] max-w-[80vw]" />
      <div className="water-grid pointer-events-none absolute inset-0 opacity-40" />
      <WaterAtmosphere density={44} />

      <div className="section-shell relative z-10 flex min-h-[100svh] flex-col pt-24 lg:pt-28">
        <div className="hero-content flex flex-1 items-center py-10 sm:py-16 lg:py-12">
          <div className="max-w-2xl lg:w-[57%] lg:max-w-none">
            <span className="hero-eyebrow eyebrow"><span className="h-px w-8 bg-aqua" />PURE WATER SOLUTIONS</span>
            <h1 id="hero-title" className="mt-6 text-[2.65rem] font-extrabold leading-[1.02] tracking-[-0.055em] text-on-dark sm:text-6xl lg:text-[4.35rem] xl:text-[5rem]">
              <span className="hero-title-line block overflow-hidden pb-1"><span className="block">Redefining the Future</span></span>
              <span className="hero-title-line block overflow-hidden pb-2"><span className="block">of <span className="text-aqua">Pure Water.</span></span></span>
            </h1>
            <p className="hero-copy mt-6 max-w-lg text-sm leading-7 text-on-dark-muted sm:text-base lg:mt-7">Complete water purification solutions for homes, businesses and industries across Sri Lanka.</p>
            <div className="hero-actions mt-8 flex flex-col gap-3 min-[420px]:flex-row lg:mt-9">
              <ButtonLink to="/bluvia">Explore BLUVIA</ButtonLink>
              <ButtonLink to="/solutions" variant="outline" arrow={false}>Our Solutions<ArrowRight className="link-arrow size-4" /></ButtonLink>
            </div>
          </div>
        </div>

        <div className="relative mb-12 grid grid-cols-2 gap-y-6 border-t border-on-dark/15 py-6 backdrop-blur-[2px] lg:mb-10 lg:grid-cols-4 lg:py-7">
          {features.map((feature, index) => (
            <div key={feature.title} className="hero-feature flex items-center gap-3 px-1 sm:px-4 lg:border-r lg:border-on-dark/15 lg:last:border-0">
              <feature.icon className="size-6 shrink-0 text-aqua lg:size-7" strokeWidth={1.4} aria-hidden="true" />
              <p className="text-[0.7rem] leading-5 text-on-dark sm:text-xs lg:text-sm"><span className="block font-bold">{feature.title}</span><span className="block text-on-dark-muted">{feature.subtitle}</span></p>
              <span className="sr-only">Feature {index + 1}</span>
            </div>
          ))}
        </div>
        <a href="#about-natural-lanka" className="hero-scroll absolute bottom-3 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[0.58rem] font-medium tracking-wide text-on-dark-muted transition-colors hover:text-aqua">
          <span className="flex h-7 w-4 justify-center rounded-full border border-on-dark-muted/60 pt-1"><span className="scroll-dot size-1 rounded-full bg-aqua" /></span>
          <span>Scroll to Explore</span><ArrowDown className="sr-only" />
        </a>
      </div>
    </section>
  );
}
