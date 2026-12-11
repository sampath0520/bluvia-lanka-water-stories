import { createFileRoute } from "@tanstack/react-router";
import { InnerPage } from "@/components/inner-page";
import { solutionPages } from "@/data/site";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/solutions/commercial")({
  head: () => pageHead("Commercial Water Purification | Natural Lanka", "Water purification solutions for hotels, restaurants, offices and commercial applications, planned around consumption and operating requirements."),
  component: () => <InnerPage content={solutionPages.commercial} kind="solution" />,
});
