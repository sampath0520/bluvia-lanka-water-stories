import { useRef } from "react";
import { CalendarCheck, Check, MessageCircle, Phone, Wrench } from "lucide-react";

import serviceImage from "@/assets/service-technician.webp.asset.json";
import { ButtonLink } from "@/components/ui/button-link";
import { contact } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";

const serviceItems = ["Installation Support", "Periodic Maintenance", "Maintenance Guidance", "After-Sales Assistance"];

export function ServiceSection() {
  const scope = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".service-image-mask", { clipPath: "inset(100% 0 0 0)", duration: 1.2, ease: "power3.inOut", scrollTrigger: { trigger: scope.current, start: "top 72%" } });
      gsap.from(".service-reveal", { y: 28, autoAlpha: 0, duration: 0.8, stagger: 0.09, ease: "power3.out", scrollTrigger: { trigger: scope.current, start: "top 68%" } });
      gsap.to(".service-image", { yPercent: 6, ease: "none", scrollTrigger: { trigger: scope.current, start: "top bottom", end: "bottom top", scrub: 1 } });
    });
    return () => media.revert();
  }, { scope });

  return (
    <section ref={scope} className="bg-background py-20 lg:py-32">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="service-image-mask relative overflow-hidden rounded-xl shadow-elegant">
          <div className="aspect-[4/3] overflow-hidden"><img src={serviceImage.url} alt="Technician inspecting a water filtration system" width={1472} height={1104} loading="lazy" className="service-image size-full scale-105 object-cover" /></div>
          <div className="absolute bottom-5 left-5 right-5 flex items-center gap-4 rounded-lg border border-on-dark/15 bg-navy/90 p-4 text-on-dark backdrop-blur-lg sm:bottom-7 sm:left-7 sm:right-auto">
            <span className="grid size-11 place-items-center rounded-full bg-aqua text-primary-foreground"><Wrench className="size-5" /></span>
            <div><p className="text-xs font-bold">Need service assistance?</p><a href={contact.phoneHref} className="mt-1 block text-sm font-bold text-aqua hover:text-aqua-bright">{contact.phoneDisplay}</a></div>
          </div>
        </div>
        <div>
          <span className="service-reveal eyebrow eyebrow-dark">INSTALLATION & AFTER-SALES SERVICE</span>
          <h2 className="service-reveal mt-5 text-3xl font-extrabold leading-[1.08] tracking-[-0.045em] text-foreground sm:text-4xl lg:text-[3.15rem]">Support That Continues Beyond Installation</h2>
          <p className="service-reveal mt-6 text-sm leading-7 text-slate sm:text-base">Our service team supports customers with installation, maintenance guidance and after-sales assistance for their water purification systems.</p>
          <div className="service-reveal mt-8 grid gap-4 sm:grid-cols-2">
            {serviceItems.map((item) => <div key={item} className="flex items-center gap-3 text-sm font-semibold text-foreground"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-ice text-ocean"><Check className="size-3.5" /></span>{item}</div>)}
          </div>
          <div className="service-reveal mt-9 flex flex-col gap-3 min-[420px]:flex-row">
            <ButtonLink to="/service" variant="dark">Talk to Our Service Team</ButtonLink>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-border px-5 text-sm font-bold text-foreground transition-colors hover:border-aqua hover:bg-ice"><MessageCircle className="size-4 text-ocean" />WhatsApp</a>
          </div>
          <div className="service-reveal mt-7 flex items-center gap-2 text-xs text-slate"><CalendarCheck className="size-4 text-ocean" /><span>Maintenance timing depends on your system and operating conditions.</span></div>
        </div>
      </div>
    </section>
  );
}
