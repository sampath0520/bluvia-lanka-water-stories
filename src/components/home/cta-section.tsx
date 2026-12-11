import { useRef } from "react";
import { Phone } from "lucide-react";

import heroImage from "@/assets/hero-ro-system.webp.asset.json";
import { ButtonLink } from "@/components/ui/button-link";
import { WaterAtmosphere } from "@/components/water-atmosphere";
import { contact } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";

export function CTASection() {
  const scope = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".cta-reveal", { y: 32, autoAlpha: 0, duration: 0.85, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: scope.current, start: "top 75%" } });
      gsap.fromTo(".cta-water", { xPercent: 8 }, { xPercent: -4, ease: "none", scrollTrigger: { trigger: scope.current, start: "top bottom", end: "bottom top", scrub: 1 } });
    });
    return () => media.revert();
  }, { scope });

  return (
    <section ref={scope} className="dark-section overflow-hidden py-20 lg:py-28">
      <div className="cta-water absolute inset-y-0 right-0 w-[70%] opacity-25"><img src={heroImage.url} alt="" width={1152} height={1440} loading="lazy" className="size-full object-cover" /></div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/50" />
      <WaterAtmosphere density={25} />
      <div className="water-orb absolute -right-32 -top-20 size-[36rem]" />
      <div className="section-shell relative">
        <div className="max-w-3xl">
          <span className="cta-reveal eyebrow">LET’S TALK ABOUT YOUR WATER</span>
          <h2 className="cta-reveal mt-5 text-3xl font-extrabold leading-[1.06] tracking-[-0.05em] text-on-dark sm:text-5xl lg:text-6xl">Let’s Find the Right Water Solution for You.</h2>
          <p className="cta-reveal mt-6 max-w-xl text-sm leading-7 text-on-dark-muted sm:text-base">Tell us what you need. Our team can help you explore a suitable water purification solution.</p>
          <div className="cta-reveal mt-8 flex flex-col gap-3 min-[420px]:flex-row">
            <ButtonLink to="/contact">Get a Quote</ButtonLink>
            <a href={contact.phoneHref} className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-on-dark/25 px-6 text-sm font-bold text-on-dark transition-colors hover:border-aqua hover:bg-aqua/10"><Phone className="size-4 text-aqua" />Call {contact.phoneDisplay}</a>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px caustic-line" />
    </section>
  );
}
