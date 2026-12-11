import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/contact-page";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Natural Lanka Water Solutions | Request a Quote", "Call 070 620 2320 or prepare a WhatsApp consultation request for residential, commercial, industrial or bottled water purification."),
  component: ContactPage,
});
