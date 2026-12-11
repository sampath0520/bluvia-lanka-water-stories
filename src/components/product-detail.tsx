import { Check, Droplets, RefreshCw, SlidersHorizontal, Sun, Waves } from "lucide-react";

import productImage from "@/assets/hero-ro-system.webp.asset.json";
import { CTASection } from "@/components/home/cta-section";
import { ButtonLink } from "@/components/ui/button-link";

const features = [
  { icon: Waves, name: "Reverse Osmosis (RO) filtration" },
  { icon: Droplets, name: "Sediment filtration" },
  { icon: SlidersHorizontal, name: "Activated carbon filtration & TDS control" },
  { icon: Sun, name: "UV sterilization" },
  { icon: RefreshCw, name: "Automatic flushing" },
];

export function ProductDetail() {
  return (
    <main>
      <section className="dark-section overflow-hidden pb-16 pt-32 lg:pb-24 lg:pt-36">
        <div className="section-shell grid items-center gap-10 lg:grid-cols-2">
          <div><span className="eyebrow">BLUVIA SERIES · FEATURED SYSTEM</span><h1 className="mt-5 text-5xl font-extrabold tracking-[-0.06em] text-on-dark sm:text-7xl">BLUVIA 500</h1><p className="mt-5 text-xl font-bold text-aqua">Up to 500 Liters per Day</p><p className="mt-6 max-w-xl text-sm leading-7 text-on-dark-muted sm:text-base">BLUVIA 500 is a complete water purification system designed to produce up to 500 liters per day.</p><div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row"><ButtonLink to="/contact">Request a Quote</ButtonLink><ButtonLink to="/products" variant="outline">View Product Range</ButtonLink></div></div>
          <div className="relative aspect-[4/5] max-h-[38rem] overflow-hidden rounded-xl"><img src={productImage.url} alt="BLUVIA 500 reverse osmosis system, illustrative configuration" width={1152} height={1440} className="size-full object-cover" /></div>
        </div>
      </section>
      <section className="bg-ice py-20 lg:py-28"><div className="section-shell"><div className="max-w-3xl"><span className="eyebrow eyebrow-dark">FILTRATION TECHNOLOGY</span><h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">Known filtration features</h2><p className="mt-5 text-sm leading-7 text-slate">The exact component arrangement and final configuration should be confirmed for your installation.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{features.map((feature, index) => <div key={feature.name} className="rounded-lg border border-border bg-card p-5"><feature.icon className="size-6 text-ocean" strokeWidth={1.4} /><span className="mt-5 block text-[0.6rem] font-bold tracking-widest text-slate">0{index + 1}</span><h3 className="mt-2 text-sm font-bold leading-6">{feature.name}</h3></div>)}</div></div></section>
      <section className="bg-background py-20 lg:py-28"><div className="section-shell grid gap-12 lg:grid-cols-2"><div><span className="eyebrow eyebrow-dark">SUITABLE APPLICATIONS</span><h2 className="mt-5 text-3xl font-extrabold tracking-tight">Configuration comes first.</h2><p className="mt-5 text-sm leading-7 text-slate">Potential applications include homes, hotels and restaurants, offices, factories and bottled water production. Suitability depends on the required configuration and site assessment; not every application is appropriate for every installation.</p></div><div className="grid gap-4 sm:grid-cols-2">{["Homes", "Hotels & restaurants", "Offices", "Factories", "Bottled water production", "Site-assessed requirements"].map((item) => <div key={item} className="flex items-center gap-3 rounded-md bg-ice p-4 text-sm font-semibold"><Check className="size-4 text-ocean" />{item}</div>)}</div></div></section>
      <CTASection />
    </main>
  );
}
