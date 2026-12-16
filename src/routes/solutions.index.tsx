import { createFileRoute } from "@tanstack/react-router";
import { InnerPage } from "@/components/inner-page";
import { pageContent } from "@/data/site";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/solutions/")({
  head: () => pageHead("Water Purification Solutions | Natural Lanka Water Solutions", "Explore residential, commercial, industrial and bottled water purification solutions for different requirements and capacities."),
  component: () => <InnerPage content={pageContent.solutions} kind="solutions" />,
});
