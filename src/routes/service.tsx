import { createFileRoute } from "@tanstack/react-router";
import { InnerPage } from "@/components/inner-page";
import { pageContent } from "@/data/site";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/service")({
  head: () => pageHead("Installation & Water Purifier Service | Natural Lanka", "Contact Natural Lanka Water Solutions for installation support, periodic maintenance, maintenance guidance and after-sales assistance."),
  component: () => <InnerPage content={pageContent.service} kind="service" />,
});
