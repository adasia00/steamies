import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "STEAMIES | A Children’s Lifestyle Company",
    template: "%s | STEAMIES",
  },
  description:
    "Nurturing curious minds. Growing confident hearts. Building bright futures. Explore STEAMIES and six growing divisions for children and families.",
  openGraph: {
    title: "STEAMIES | A Children’s Lifestyle Company",
    description:
      "Rooted in faith. Grown with love. Discover six ways to learn, play, and grow with STEAMIES.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
