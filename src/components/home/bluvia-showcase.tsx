import { useRef } from "react";

import bluviaImage from "@/assets/bluvia-premium-purifier.webp.asset.json";
import { ButtonLink } from "@/components/ui/button-link";
import { WaterAtmosphere } from "@/components/water-atmosphere";
import { gsap, useGSAP } from "@/lib/gsap";

export function BluviaShowcase() {
  const scope = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".bluvia-letter", { yPercent: 115, duration: 1, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: scope.current, start: "top 68%" } });
      gsap.from(".bluvia-reveal", { y: 26, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: scope.current, start: "top 64%" } });
      gsap.from(".bluvia-product", { y: 90, autoAlpha: 0, scale: 0.94, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: scope.current, start: "top 70%" } });
      gsap.to(".bluvia-product", { yPercent: -7, ease: "none", scrollTrigger: { trigger: scope.current, start: "top bottom", end: "bottom top", scrub: 1 } });
      gsap.to(".bluvia-copy", { yPercent: 5, ease: "none", scrollTrigger: { trigger: scope.current, start: "top bottom", end: "bottom top", scrub: 1.2 } });
    });
    return () => media.revert();
  }, { scope });

  return (
    <section ref={scope} className="dark-section overflow-hidden py-20 lg:py-28" aria-labelledby="bluvia-heading">
      <div className="water-grid absolute inset-0 opacity-60" />
      <WaterAtmosphere density={28} />
      <div className="water-orb absolute -right-20 top-1/4 size-[38rem]" />
      <div className="section-shell relative grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="bluvia-copy relative z-10 order-2 lg:order-1">
          <span className="bluvia-reveal eyebrow">OUR PREMIUM BRAND</span>
          <h2 id="bluvia-heading" className="mt-5 flex overflow-hidden text-[4.7rem] font-extrabold leading-none tracking-[-0.075em] text-on-dark sm:text-[6rem] lg:text-[7.4rem]" aria-label="BLUVIA">
            {"BLUVIA".split("").map((letter, index) => <span key={index} className="bluvia-letter inline-block" aria-hidden="true">{letter}</span>)}
          </h2>
          <div className="bluvia-reveal mt-5 h-px w-32 caustic-line" />
          <p className="bluvia-reveal mt-6 text-xl font-bold tracking-tight text-on-dark sm:text-2xl">Pure Water. Elevated Living.</p>
          <p className="bluvia-reveal mt-5 max-w-lg text-sm leading-7 text-on-dark-muted sm:text-base">BLUVIA brings together advanced water purification technology and carefully selected filtration components to deliver reliable water purification solutions for modern homes and businesses.</p>
          <div className="bluvia-reveal mt-8 flex flex-col gap-3 min-[420px]:flex-row">
            <ButtonLink to="/bluvia">Discover BLUVIA</ButtonLink>
            <ButtonLink to="/products" variant="outline">Explore Products</ButtonLink>
          </div>
        </div>
        <div className="relative order-1 min-h-[22rem] lg:order-2 lg:min-h-[42rem]">
          <div className="absolute left-1/2 top-1/2 size-[19rem] -translate-x-1/2 -translate-y-1/2 sm:size-[28rem]">
            <div className="water-ripple absolute inset-0" /><div className="water-ripple absolute inset-0" /><div className="water-ripple absolute inset-0" />
          </div>
          <img src={bluviaImage.url} alt="Premium BLUVIA water purifier with a flowing water ribbon" width={1152} height={1440} loading="lazy" className="bluvia-product absolute inset-0 size-full object-contain" />
          <span className="absolute bottom-5 right-0 hidden text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-on-dark-muted lg:block">Natural Lanka Water Solutions · Premium Brand</span>
        </div>
      </div>
    </section>
  );
}
