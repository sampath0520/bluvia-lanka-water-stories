import { createFileRoute } from "@tanstack/react-router";
import { InnerPage } from "@/components/inner-page";
import { solutionPages } from "@/data/site";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/solutions/bottled-water")({
  head: () => pageHead("Bottled Water Production Solutions | Natural Lanka", "Discuss purification requirements for bottled water production, including feed water, production targets and operating conditions."),
  component: () => <InnerPage content={solutionPages["bottled-water"]} kind="solution" />,
});
