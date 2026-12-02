import type { Metadata } from "next";
import { DivisionPage } from "@/components/division-page";
import { divisions } from "@/lib/divisions";

export const metadata: Metadata = {
  title: "Learning",
  description:
    "Explore STEAMIES Learning, a growing home for children’s books, educational resources, and curious minds.",
};

export default function LearningPage() {
  return <DivisionPage division={divisions[1]} />;
}
