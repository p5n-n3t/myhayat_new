import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About My Hayat",
  description: "Meet My Hayat, a pre-beta prototype for reflective conversations in Lebanese Arabic and Arabizi.",
  path: "/about",
  keywords: ["about My Hayat", "Lebanese mental health AI", "Lebanese Arabizi prototype"],
});
