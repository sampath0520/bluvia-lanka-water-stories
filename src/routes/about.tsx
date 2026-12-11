import { createFileRoute } from "@tanstack/react-router";
import { InnerPage } from "@/components/inner-page";
import { pageContent } from "@/data/site";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Natural Lanka Water Solutions | Water Expertise in Sri Lanka", "Learn about Natural Lanka Water Solutions and its requirement-led approach to residential, commercial and industrial water purification."),
  component: () => <InnerPage content={pageContent.about} kind="about" />,
});
