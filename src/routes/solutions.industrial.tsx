import { createFileRoute } from "@tanstack/react-router";
import { InnerPage } from "@/components/inner-page";
import { solutionPages } from "@/data/site";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/solutions/industrial")({
  head: () => pageHead("Industrial Water Purification | Natural Lanka", "Explore industrial water purification solutions for factories, production processes and higher-capacity treatment requirements."),
  component: () => <InnerPage content={solutionPages.industrial} kind="solution" />,
});
