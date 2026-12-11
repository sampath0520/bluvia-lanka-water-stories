import { createFileRoute } from "@tanstack/react-router";
import { ProductDetail } from "@/components/product-detail";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/products/bluvia-500")({
  head: () => pageHead("BLUVIA 500 Water Purification System | Up to 500 LPD", "Discover BLUVIA 500, a complete water purification system designed to produce up to 500 liters per day, with RO, sediment, carbon, UV and automatic flushing features."),
  component: ProductDetail,
});
