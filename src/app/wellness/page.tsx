import type { Metadata } from "next";
import { DivisionPage } from "@/components/division-page";
import { divisions } from "@/lib/divisions";

export const metadata: Metadata = {
  title: "Wellness",
  description:
    "Discover STEAMIES Wellness: family wellness resources in development, including support for mothers and practical information for fathers.",
};

export default function WellnessPage() {
  return <DivisionPage division={divisions[3]} />;
}
