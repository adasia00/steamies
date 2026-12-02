import type { Metadata } from "next";
import { DivisionPage } from "@/components/division-page";
import { divisions } from "@/lib/divisions";

export const metadata: Metadata = {
  title: "Play",
  description:
    "Discover STEAMIES Play: future collections for imaginative play, hands-on discovery, and STEM activities.",
};

export default function PlayPage() {
  return <DivisionPage division={divisions[2]} />;
}
