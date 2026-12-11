import { useRef, type ReactNode } from "react";
import { Check } from "lucide-react";

import aboutImage from "@/assets/about-nature.webp.asset.json";
import bluviaImage from "@/assets/bluvia-premium-purifier.webp.asset.json";
import productImage from "@/assets/bluvia-product-family.webp.asset.json";
import serviceImage from "@/assets/service-technician.webp.asset.json";
import industrialImage from "@/assets/industrial-solutions.webp.asset.json";
import { CTASection } from "@/components/home/cta-section";
import { ProductsSection } from "@/components/home/products-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { ServiceSection } from "@/components/home/service-section";
import { SolutionsSection } from "@/components/home/solutions-section";
import { WhySection } from "@/components/home/why-section";
import { ButtonLink } from "@/components/ui/button-link";
import { WaterAtmosphere } from "@/components/water-atmosphere";
import { gsap, useGSAP } from "@/lib/gsap";

export type PageContent = { eyebrow: string; title: string; description: string; heading: string; body: string };
export type InnerPageKind = "about" | "bluvia" | "solutions" | "products" | "service" | "projects" | "solution";

const images = { about: aboutImage.url, bluvia: bluviaImage.url, solutions: industrialImage.url, products: productImage.url, service: serviceImage.url, projects: industrialImage.url, solution: industrialImage.url };

export function InnerPage({ content, kind, children }: { content: PageContent; kind: InnerPageKind; children?: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline.from(".inner-hero-image", { autoAlpha: 0, scale: 1.07, duration: 1.3 }).from(".inner-hero-reveal", { y: 28, autoAlpha: 0, duration: 0.75, stagger: 0.1 }, 0.25);
      gsap.from(".inner-content-reveal", { y: 30, autoAlpha: 0, duration: 0.85, stagger: 0.1, scrollTrigger: { trigger: ".inner-content", start: "top 78%" } });
    });
    return () => media.revert();
  }, { scope });

  return (
    <div ref={scope}>
      <main>
        <section className="dark-section relative flex min-h-[72svh] items-center overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-36">
          <div className="absolute inset-y-0 right-0 w-full lg:w-[55%]"><img src={images[kind]} alt="" className="inner-hero-image size-full object-cover opacity-35 lg:opacity-65" /></div>
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/35" />
          <WaterAtmosphere density={20} />
          <div className="section-shell relative">
            <div className="max-w-3xl">
              <span className="inner-hero-reveal eyebrow">{content.eyebrow}</span>
              <h1 className="inner-hero-reveal mt-5 text-4xl font-extrabold leading-[1.04] tracking-[-0.055em] text-on-dark sm:text-5xl lg:text-7xl">{content.title}</h1>
              <p className="inner-hero-reveal mt-6 max-w-2xl text-sm leading-7 text-on-dark-muted sm:text-lg">{content.description}</p>
              <div className="inner-hero-reveal mt-8"><ButtonLink to="/contact">Discuss Your Requirements</ButtonLink></div>
            </div>
          </div>
        </section>
        <section className="inner-content bg-background py-20 lg:py-28">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div className="inner-content-reveal"><span className="eyebrow eyebrow-dark">OUR APPROACH</span><h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-4xl">{content.heading}</h2></div>
            <div className="inner-content-reveal"><p className="text-base leading-8 text-slate">{content.body}</p><div className="mt-8 grid gap-4 sm:grid-cols-2">{["Requirement-led system selection", "Installation and maintenance guidance", "Capacity based on your application", "After-sales assistance"].map((item) => <div key={item} className="flex items-center gap-3 text-sm font-semibold"><span className="grid size-6 place-items-center rounded-full bg-ice text-ocean"><Check className="size-3.5" /></span>{item}</div>)}</div></div>
          </div>
        </section>
        {kind === "bluvia" || kind === "products" ? <ProductsSection /> : null}
        {kind === "solutions" ? <SolutionsSection /> : null}
        {kind === "service" ? <ServiceSection /> : null}
        {kind === "projects" ? <ProjectsSection /> : null}
        {kind === "about" || kind === "solutions" || kind === "solution" ? <WhySection /> : null}
        {children}
        <CTASection />
      </main>
    </div>
  );
}
