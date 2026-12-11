import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import residentialImage from "@/assets/residential-application.webp.asset.json";
import commercialImage from "@/assets/commercial-solutions.webp.asset.json";
import industrialImage from "@/assets/industrial-solutions.webp.asset.json";
import bottledImage from "@/assets/bottled-water-solutions.webp.asset.json";
import { SectionHeading } from "@/components/section-heading";
import { gsap, useGSAP } from "@/lib/gsap";

const applications = [
  { title: "Residential installations", type: "HOMES", image: residentialImage.url, href: "/solutions/home" },
  { title: "Hotels and restaurants", type: "HOSPITALITY", image: commercialImage.url, href: "/solutions/commercial" },
  { title: "Commercial facilities", type: "COMMERCIAL", image: industrialImage.url, href: "/solutions/commercial" },
  { title: "Production applications", type: "PRODUCTION", image: bottledImage.url, href: "/solutions/bottled-water" },
] as const;

export function ProjectsSection() {
  const scope = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".application-item", { y: 35, autoAlpha: 0, duration: 0.85, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".applications-grid", start: "top 80%" } });
    });
    return () => media.revert();
  }, { scope });

  return (
    <section ref={scope} className="bg-ice py-20 lg:py-32">
      <div className="section-shell">
        <SectionHeading eyebrow="PROJECTS & APPLICATIONS" title="Water Solutions in Action" description="Explore the applications our purification solutions are designed to serve. Images below are representative, not completed company projects." />
        <div className="applications-grid mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {applications.map((item, index) => (
            <Link key={item.title} to={item.href} className={`application-item group relative overflow-hidden rounded-lg bg-navy ${index < 2 ? "lg:col-span-7 lg:odd:col-span-5" : "lg:col-span-5 lg:odd:col-span-7"}`}>
              <div className="aspect-[16/9]"><img src={item.image} alt={`${item.title} application illustration`} width={1000} height={667} loading="lazy" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" /></div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-on-dark"><div><span className="text-[0.6rem] font-bold tracking-[0.2em] text-aqua">{item.type}</span><h3 className="mt-2 text-xl font-extrabold tracking-tight">{item.title}</h3></div><span className="grid size-10 shrink-0 place-items-center rounded-full border border-on-dark/30 transition-colors group-hover:border-aqua group-hover:bg-aqua group-hover:text-primary-foreground"><ArrowUpRight className="size-4" /></span></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
