import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/home";
import { homeHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => homeHead("Oviedo Properties | Residential, commercial and rental property in Surrey, BC"),
  component: Home,
});
