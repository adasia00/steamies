import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  BookOpen,
  Heart,
  Leaf,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import type { CSSProperties } from "react";
import { NewsletterForm } from "@/components/newsletter-form";
import { ComingSoonArtwork } from "@/components/coming-soon-artwork";
import { divisions } from "@/lib/divisions";
import { publicAsset } from "@/lib/public-asset";

const ideas = [
  { label: "Science", color: "blue" },
  { label: "Technology", color: "green" },
  { label: "Engineering", color: "yellow" },
  { label: "Arts", color: "orange" },
  { label: "Math", color: "red" },
  { label: "Investing", color: "cream" },
  { label: "Emotional intelligence", color: "purple" },
  { label: "Social studies", color: "brown" },
];

export default function Home() {
  return (
    <main id="main-content">
      <section className="home-hero">
        <div className="home-hero-inner section-wrap">
          <div className="home-hero-copy">
            <p className="eyebrow">
              A children’s lifestyle company
              <span className="eyebrow-dot" />
            </p>
            <h1 aria-label="Welcome to the STEAMIES family." className="welcome-heading">
              <span>Welcome to the</span>
              <Image
                alt=""
                aria-hidden="true"
                className="brand-spelling"
                height={94}
                src={publicAsset("/brand/wordmark.png")}
                width={486}
              />
              <span>family.</span>
            </h1>
            <p className="hero-description">
              A growing world of thoughtful essentials, learning, play, and
              discovery—made to nurture curious minds and confident hearts.
            </p>
            <div className="button-row">
              <Link className="button button-dark" href="/baby">
                Explore STEAMIES <ArrowRight aria-hidden="true" size={17} />
              </Link>
              <Link className="text-link" href="#divisions">
                Discover our divisions <ArrowDownRight aria-hidden="true" size={16} />
              </Link>
            </div>
            <p className="hero-motto">Rooted in faith. Grown with love.</p>
          </div>
        </div>
        <div aria-hidden="true" className="hero-bottom-rule" />
      </section>

      <section className="meet-section section-wrap">
        <div className="meet-intro">
          <p className="eyebrow">Meet STEAMIES</p>
          <div className="meet-logo-frame">
            <Image
              alt="STEAMIES, A Children’s Lifestyle Company"
              className="meet-logo"
              height={768}
              src={publicAsset("/brand/gmail-logo.png")}
              width={768}
            />
          </div>
        </div>
        <div className="meet-copy">
          <p className="mission-quote">
            “Nurturing curious minds. Growing confident hearts. Building bright
            futures.”
          </p>
          <p>
            STEAMIES is a children’s lifestyle company bringing together
            resources and ideas for every stage of growing. From early
            essentials to creative discovery, we believe children flourish when
            they’re free to wonder, learn, and be themselves.
          </p>
          <p className="meaning-label">A name for a whole world of learning</p>
          <div className="idea-list" aria-label="What STEAMIES represents">
            {ideas.map((idea) => (
              <span
                className={`idea-chip idea-chip-${idea.color}`}
                key={idea.label}
              >
                {idea.label}
              </span>
            ))}
          </div>
          <div className="button-row meet-learn-more">
            <Link className="button button-dark" href="/learn-more">
              Learn more <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="divisions-section" id="divisions">
        <div className="section-wrap">
          <div className="section-heading division-heading">
            <div>
              <p className="eyebrow">Six ways to grow</p>
            </div>
            <p>
              Each STEAMIES division has its own way of helping children learn,
              play, and flourish—together under one big-hearted brand.
            </p>
          </div>
          <div className="division-grid">
            {divisions.map((division) => (
              <Link
                className="division-card"
                href={division.path}
                key={division.slug}
                style={{ "--accent": division.accent } as CSSProperties}
              >
                <div className="division-card-image">
                  <Image
                    alt={`STEAMIES ${division.name} logo`}
                    fill
                    sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 30vw"
                    src={publicAsset(`/brand/divisions/${division.slug}.png`)}
                  />
                </div>
                <div className="division-card-copy">
                  <div>
                    <h3>{division.name}</h3>
                    <p>{division.tagline}</p>
                  </div>
                  <span aria-hidden="true" className="card-arrow">
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="philosophy-section">
        <div className="philosophy-inner section-wrap">
          <div className="philosophy-heading">
            <p className="eyebrow">The way we grow</p>
            <h2>Good things take roots.</h2>
            <p>
              A thoughtful childhood is made of many little things: room to
              explore, people who care, and a world worth looking after.
            </p>
          </div>
          <div className="philosophy-values">
            <div>
              <Lightbulb aria-hidden="true" />
              <h3>Curiosity</h3>
              <p>Make space for questions and discovery.</p>
            </div>
            <div>
              <Sparkles aria-hidden="true" />
              <h3>Creativity</h3>
              <p>Celebrate ideas, imagination, and trying.</p>
            </div>
            <div>
              <Heart aria-hidden="true" />
              <h3>Well-being</h3>
              <p>Nurture confidence, kindness, and connection.</p>
            </div>
            <div>
              <Leaf aria-hidden="true" />
              <h3>Care for our world</h3>
              <p>Grow with family, faith, and a thoughtful future in mind.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stories-section section-wrap">
        <div className="section-heading">
          <div>
            <h2>Stories are taking shape.</h2>
          </div>
          <p>
            Books, learning ideas, family resources, and STEAMIES updates are
            part of what’s ahead.
          </p>
        </div>
        <div className="story-grid">
          <article className="story-card story-card-feature">
            <BookOpen aria-hidden="true" className="story-icon" />
            <p className="eyebrow">Children’s books</p>
            <h3>A new chapter is almost here.</h3>
            <p>
              Our first STEAMIES books are getting ready to launch. We’ll share
              details soon.
            </p>
            <span className="story-status">Coming soon</span>
          </article>
          <article className="story-card story-card-resource story-card-wip">
            <div className="story-wip-copy">
              <Sparkles aria-hidden="true" className="story-icon" />
              <p className="eyebrow">Learning together</p>
              <h3>Little activities, lots to discover.</h3>
              <p>
                Family-friendly learning resources are part of our growing
                collection.
              </p>
              <span className="story-status">Coming soon</span>
            </div>
            <ComingSoonArtwork className="story-wip-artwork" />
          </article>
          <article className="story-card story-card-update">
            <p className="eyebrow">From STEAMIES</p>
            <h3>Stay close as we grow.</h3>
            <p>
              Follow along as new ideas, divisions, and future collections
              take root.
            </p>
            <Link className="text-link" href="/contact">
              Say hello <span aria-hidden="true">↗</span>
            </Link>
          </article>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="newsletter-inner section-wrap">
          <div className="newsletter-copy">
            <p className="eyebrow">A little note from us</p>
            <h2>Grow with us.</h2>
            <p>
              Be part of the STEAMIES journey. We’ll share updates as our ideas
              and collections take shape.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </main>
  );
}
