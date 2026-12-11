import { createFileRoute } from "@tanstack/react-router";
import { InnerPage } from "@/components/inner-page";
import { pageContent } from "@/data/site";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/projects")({
  head: () => pageHead("Water Purification Projects & Applications | Natural Lanka", "Explore representative residential, hospitality, commercial and production applications for Natural Lanka water purification solutions."),
  component: () => <InnerPage content={pageContent.projects} kind="projects" />,
});
