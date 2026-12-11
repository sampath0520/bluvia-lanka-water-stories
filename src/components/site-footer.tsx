import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { contact, navigation, solutionLinks } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="dark-section border-t border-on-dark/10">
      <div className="section-shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1fr] lg:py-20">
        <div>
          <BrandLogo />
          <p className="mt-6 max-w-sm text-sm leading-7 text-on-dark-muted">Water purification solutions for residential, commercial and industrial requirements, with BLUVIA as our premium product brand.</p>
          <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-aqua transition-colors hover:text-aqua-bright"><MessageCircle className="size-4" />WhatsApp our team<ArrowUpRight className="link-arrow size-4" /></a>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-on-dark">Quick links</h2>
          <div className="mt-6 flex flex-col gap-3.5">
            {navigation.slice(0, 6).map((item) => <Link key={item.href} to={item.href} className="text-sm text-on-dark-muted transition-colors hover:text-aqua">{item.label}</Link>)}
          </div>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-on-dark">Solutions</h2>
          <div className="mt-6 flex flex-col gap-3.5">
            {solutionLinks.map((item) => <Link key={item.href} to={item.href} className="text-sm text-on-dark-muted transition-colors hover:text-aqua">{item.label}</Link>)}
            <Link to="/products" className="text-sm text-on-dark-muted transition-colors hover:text-aqua">BLUVIA products</Link>
          </div>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-on-dark">Start a conversation</h2>
          <a href={contact.phoneHref} className="mt-6 flex items-center gap-3 text-lg font-bold text-on-dark transition-colors hover:text-aqua"><Phone className="size-4 text-aqua" />{contact.phoneDisplay}</a>
          <p className="mt-4 text-sm leading-6 text-on-dark-muted">Tell us your application and required capacity. We’ll help you explore a suitable solution.</p>
          <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-aqua">Request a consultation<ArrowUpRight className="link-arrow size-4" /></Link>
        </div>
      </div>
      <div className="border-t border-on-dark/10">
        <div className="section-shell flex flex-col gap-2 py-6 text-xs text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Natural Lanka Water Solutions. All rights reserved.</p>
          <p>Pure Water. Elevated Living.</p>
        </div>
      </div>
    </footer>
  );
}
