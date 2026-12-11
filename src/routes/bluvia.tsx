import { createFileRoute } from "@tanstack/react-router";
import { InnerPage } from "@/components/inner-page";
import { pageContent } from "@/data/site";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/bluvia")({
  head: () => pageHead("BLUVIA | Premium Water Purification by Natural Lanka", "Discover BLUVIA, the premium water purification brand from Natural Lanka Water Solutions. Pure Water. Elevated Living."),
  component: () => <InnerPage content={pageContent.bluvia} kind="bluvia" />,
});
