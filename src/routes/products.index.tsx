import { createFileRoute } from "@tanstack/react-router";
import { InnerPage } from "@/components/inner-page";
import { pageContent } from "@/data/site";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/products/")({
  head: () => pageHead("BLUVIA Water Purification Products | Natural Lanka", "Explore BLUVIA water purification systems and capacity categories, including BLUVIA 500 for up to 500 liters per day."),
  component: () => <InnerPage content={pageContent.products} kind="products" />,
});
