import Image from "next/image";
import type { Metadata } from "next";
import { publicAsset } from "@/lib/public-asset";

export const metadata: Metadata = {
  title: "Learn More",
  description:
    "Meet the founders and team behind STEAMIES, a children’s lifestyle company.",
};

export default function LearnMorePage() {
  return (
    <main id="main-content">
      <section className="learn-more-hero section-wrap">
        <p className="eyebrow">Learn more about STEAMIES</p>
        <h1>Meet the people behind our growing family.</h1>
        <p>
          STEAMIES is growing from a big-hearted idea into a world of learning,
          play, and discovery. We look forward to introducing the people making
          it happen.
        </p>
        <div className="learn-more-brand-frame">
          <Image
            alt="The STEAMIES master brand and six division logos"
            className="learn-more-brand"
            height={1024}
            priority
            src={publicAsset("/brand/expanded-logo.png")}
            width={1536}
          />
        </div>
      </section>

      <section className="learn-more-people section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The people behind the purpose</p>
            <h2>It takes a caring team to help a family grow.</h2>
          </div>
          <p>
            Our founder and team introductions are being prepared. Check back
            as the STEAMIES story continues to take shape.
          </p>
        </div>
        <div className="learn-more-grid">
          <article className="learn-more-card learn-more-founders">
            <p className="eyebrow">Meet the founders</p>
            <h3>Our story starts with a big idea.</h3>
            <p>
              Founder introductions and the story behind STEAMIES are coming
              soon.
            </p>
            <span className="story-status">Founder profiles coming soon</span>
          </article>
          <article className="learn-more-card learn-more-team">
            <p className="eyebrow">Meet the team</p>
            <h3>Many hands, one growing family.</h3>
            <p>
              We’ll introduce the people bringing each STEAMIES division to
              life as the team grows.
            </p>
            <span className="story-status">Team introductions coming soon</span>
          </article>
        </div>
      </section>
    </main>
  );
}
