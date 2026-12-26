// @template: landing
import type { Metadata } from "next";

import { homeMetadata, HomePageView } from "@/app/components/home/HomePageView";

export function generateMetadata(): Metadata {
  return homeMetadata("fr");
}

export default function Page() {
  return <HomePageView locale="fr" />;
}
