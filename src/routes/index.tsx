import { createFileRoute } from "@tanstack/react-router";

import { AboutSection } from "@/components/home/about-section";
import { BluviaShowcase } from "@/components/home/bluvia-showcase";
import { CTASection } from "@/components/home/cta-section";
import { HeroSection } from "@/components/home/hero-section";
import { ProductsSection } from "@/components/home/products-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { ServiceSection } from "@/components/home/service-section";
import { SolutionsSection } from "@/components/home/solutions-section";
import { WhySection } from "@/components/home/why-section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Natural Lanka Water Solutions | Premium Water Purification in Sri Lanka" },
      { name: "description", content: "Explore water purification solutions for homes, hotels, businesses and industries from Natural Lanka Water Solutions and its premium BLUVIA brand." },
      { property: "og:title", content: "Natural Lanka Water Solutions | Pure Water. Elevated Living." },
      { property: "og:description", content: "Complete water purification solutions for homes, businesses and industries across Sri Lanka." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <BluviaShowcase />
      <SolutionsSection />
      <ProductsSection />
      <WhySection />
      <ServiceSection />
      <ProjectsSection />
      <CTASection />
    </main>
  );
}
