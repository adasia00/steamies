import type { Metadata } from "next";
import { DivisionPage } from "@/components/division-page";
import { divisions } from "@/lib/divisions";

export const metadata: Metadata = {
  title: "Baby",
  description:
    "Discover STEAMIES Baby: thoughtful essentials, reusable diapering, and sustainable parenting ideas in development.",
};

export default function BabyPage() {
  return <DivisionPage division={divisions[0]} />;
}
