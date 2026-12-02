import type { Metadata } from "next";
import { DivisionPage } from "@/components/division-page";
import { divisions } from "@/lib/divisions";

export const metadata: Metadata = {
  title: "Create",
  description:
    "Explore STEAMIES Create, a growing space for art, crafts, creative activity kits, and children's self-expression.",
};

export default function CreatePage() {
  return <DivisionPage division={divisions[5]} />;
}
