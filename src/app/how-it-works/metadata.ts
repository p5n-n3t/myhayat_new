import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "How My Hayat Works",
  description: "See how the My Hayat prototype approaches language, context, and response safety for Lebanese Arabic and Arabizi.",
  path: "/how-it-works",
  keywords: ["how My Hayat works", "conversational AI design", "mental health chatbot safety", "Lebanese Arabic AI"],
});
