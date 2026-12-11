import { createFileRoute } from "@tanstack/react-router";
import { InnerPage } from "@/components/inner-page";
import { solutionPages } from "@/data/site";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/solutions/home")({
  head: () => pageHead("Home Water Purification Solutions | Natural Lanka", "Explore water purification solutions for homes, apartments and residential applications, selected around your water source and usage."),
  component: () => <InnerPage content={solutionPages.home} kind="solution" />,
});
