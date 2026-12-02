import type { Metadata } from "next";
import { DivisionPage } from "@/components/division-page";
import { divisions } from "@/lib/divisions";

export const metadata: Metadata = {
  title: "Grow",
  description:
    "Discover STEAMIES Grow: future gardening ideas, nature-based learning, and sustainability education for children.",
};

export default function GrowPage() {
  return <DivisionPage division={divisions[4]} />;
}
