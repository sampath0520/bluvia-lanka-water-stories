import homeSolutions from "@/assets/home-solutions.webp.asset.json";
import commercialSolutions from "@/assets/commercial-solutions.webp.asset.json";
import industrialSolutions from "@/assets/industrial-solutions.webp.asset.json";
import bottledSolutions from "@/assets/bottled-water-solutions.webp.asset.json";
import product500 from "@/assets/bluvia-500-illustration.webp.asset.json";
import product1000 from "@/assets/capacity-1000-illustration.webp.asset.json";
import product2500 from "@/assets/capacity-2500-illustration.webp.asset.json";

export const contact = {
  phoneDisplay: "070 620 2320",
  phoneHref: "tel:0706202320",
  whatsapp:
    "https://wa.me/94706202320?text=Hello%20Natural%20Lanka%20Water%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20water%20purification%20solution.",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "BLUVIA", href: "/bluvia" },
  { label: "Products", href: "/products" },
  { label: "Service", href: "/service" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

export const solutionLinks = [
  { label: "Home Solutions", href: "/solutions/home" },
  { label: "Commercial Solutions", href: "/solutions/commercial" },
  { label: "Industrial Solutions", href: "/solutions/industrial" },
  { label: "Bottled Water Solutions", href: "/solutions/bottled-water" },
] as const;

export const solutions = [
  {
    title: "Home Solutions",
    copy: "Pure and reliable water solutions for your family.",
    image: homeSolutions.url,
    alt: "Modern home representing residential water purification applications",
    href: "/solutions/home",
    number: "01",
  },
  {
    title: "Commercial Solutions",
    copy: "Water purification systems for hotels, restaurants and offices.",
    image: commercialSolutions.url,
    alt: "Hotel representing commercial water purification applications",
    href: "/solutions/commercial",
    number: "02",
  },
  {
    title: "Industrial Solutions",
    copy: "High-capacity purification systems for factories and production facilities.",
    image: industrialSolutions.url,
    alt: "Industrial facility representing high-capacity purification applications",
    href: "/solutions/industrial",
    number: "03",
  },
  {
    title: "Bottled Water Solutions",
    copy: "Complete RO systems for bottled water production.",
    image: bottledSolutions.url,
    alt: "Water bottle representing bottled water production applications",
    href: "/solutions/bottled-water",
    number: "04",
  },
] as const;

export const products = [
  {
    name: "BLUVIA 500",
    capacity: "Up to 500 Liters per Day",
    description: "A complete water purification system for suitably assessed applications.",
    image: product500.url,
    position: "left",
    href: "/products/bluvia-500",
    badge: "Featured",
  },
  {
    name: "1,000 LPD System",
    capacity: "Capacity category · 1,000 LPD",
    description: "Contact us for specifications and a suitable configuration.",
    image: product1000.url,
    position: "center",
    href: "/contact",
    badge: "Capacity option",
  },
  {
    name: "2,500–3,000 LPD System",
    capacity: "Capacity category · 2,500–3,000 LPD",
    description: "Contact us for specifications and a suitable configuration.",
    image: product2500.url,
    position: "right",
    href: "/contact",
    badge: "Capacity option",
  },
] as const;

export const pageContent = {
  about: {
    eyebrow: "ABOUT NATURAL LANKA",
    title: "Water solutions designed for better living.",
    description: "Natural Lanka Water Solutions delivers water purification solutions for residential, commercial and industrial requirements across Sri Lanka.",
    heading: "From product selection to after-sales support.",
    body: "We help customers explore suitable purification systems for their water needs, with installation guidance and ongoing service assistance. BLUVIA is our premium water purification product brand.",
  },
  bluvia: {
    eyebrow: "OUR PREMIUM BRAND",
    title: "BLUVIA",
    description: "Pure Water. Elevated Living. A premium water purification brand from Natural Lanka Water Solutions.",
    heading: "Advanced purification, thoughtfully presented.",
    body: "BLUVIA brings together water purification technology and carefully selected filtration components for modern homes and businesses. Final system configuration depends on your water source and requirements.",
  },
  solutions: {
    eyebrow: "COMPLETE CAPABILITY",
    title: "Water purification for every scale.",
    description: "Explore purification solutions for homes, hospitality, offices, factories and bottled water production.",
    heading: "Designed around your actual requirements.",
    body: "Every enquiry begins with the application, water source and required capacity. Our team can then help identify an appropriate system and explain installation and maintenance considerations.",
  },
  products: {
    eyebrow: "BLUVIA SERIES",
    title: "Purification systems by capacity.",
    description: "Explore BLUVIA 500 and additional capacity categories for suitably assessed applications.",
    heading: "A clearer route to the right system.",
    body: "Available categories include 500, 1,000, 2,500–3,000, 5,000, 7,500, 10,000, 15,000 and 20,000 LPD. Contact us for specifications; capacity categories are not finalized model names.",
  },
  service: {
    eyebrow: "INSTALLATION & AFTER-SALES",
    title: "Support beyond installation.",
    description: "Installation support, maintenance guidance and after-sales assistance for your water purification system.",
    heading: "Keep your system care straightforward.",
    body: "Speak with our service team about installation requirements, periodic maintenance and the appropriate replacement components for your configured system.",
  },
  projects: {
    eyebrow: "PROJECTS & APPLICATIONS",
    title: "Water solutions in action.",
    description: "Explore the residential, hospitality, commercial and industrial applications our systems are designed to serve.",
    heading: "Real project details are being prepared.",
    body: "We will publish verified installation stories here. Until then, imagery across this website illustrates applications and does not represent completed Natural Lanka projects.",
  },
} as const;

export const solutionPages = {
  home: {
    eyebrow: "HOME WATER PURIFICATION",
    title: "Better water begins at home.",
    description: "Pure and reliable water solutions selected around your family, water source and household requirements.",
    heading: "A system that fits the way you live.",
    body: "Explore suitable filtration configurations, installation considerations and ongoing maintenance for residential use. Final suitability depends on a site and water assessment.",
  },
  commercial: {
    eyebrow: "COMMERCIAL WATER PURIFICATION",
    title: "Water systems for working spaces.",
    description: "Water purification systems for hotels, restaurants and offices, planned around demand and application.",
    heading: "Capacity and care for daily operation.",
    body: "We help commercial customers consider required capacity, installation space and maintenance access before selecting a suitable purification configuration.",
  },
  industrial: {
    eyebrow: "INDUSTRIAL WATER PURIFICATION",
    title: "High-capacity purification, clearly planned.",
    description: "Purification systems for factories and production facilities with requirements assessed by application.",
    heading: "Start with the process and the water source.",
    body: "Industrial configurations depend on source water, production needs and operating conditions. Contact our team to discuss an appropriate system and site assessment.",
  },
  "bottled-water": {
    eyebrow: "BOTTLED WATER PRODUCTION",
    title: "RO systems for bottled water production.",
    description: "Explore complete reverse osmosis system requirements for bottled water production applications.",
    heading: "Plan the system around your production needs.",
    body: "Required configuration depends on source water, capacity and the overall production process. Speak with us about system selection, installation and maintenance support.",
  },
} as const;
