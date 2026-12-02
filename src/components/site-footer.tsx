import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { divisions } from "@/lib/divisions";
import { publicAsset } from "@/lib/public-asset";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link aria-label="STEAMIES home" href="/">
            <Image
              src={publicAsset("/brand/wordmark.png")}
              alt="STEAMIES"
              width={230}
              height={45}
            />
          </Link>
          <p>A Children’s Lifestyle Company</p>
          <p className="footer-motto">Rooted in faith. Grown with love.</p>
        </div>
        <div className="footer-links">
          <h2>Explore</h2>
          {divisions.map((division) => (
            <Link href={division.path} key={division.slug}>
              {division.name}
            </Link>
          ))}
        </div>
        <div className="footer-links footer-connect">
          <h2>Stay connected</h2>
          <p>
            Questions, ideas, or partnership inquiries? We’d love to hear what
            you’re growing.
          </p>
          <Link className="footer-contact-link" href="/contact">
            Get in touch <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
          <span className="social-note">Social channels coming soon</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 STEAMIES, LLC</span>
        <span>Made for curious minds and confident hearts.</span>
      </div>
    </footer>
  );
}
