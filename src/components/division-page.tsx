import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Flower2,
  Heart,
  Leaf,
  Palette,
  Sparkles,
} from "lucide-react";
import type { CSSProperties } from "react";
import { ComingSoon } from "@/components/coming-soon";
import { ComingSoonArtwork } from "@/components/coming-soon-artwork";
import { ProductCard } from "@/components/product-card";
import type { Division } from "@/lib/divisions";
import { publicAsset } from "@/lib/public-asset";

const divisionIcons = {
  baby: Heart,
  learning: BookOpen,
  play: Sparkles,
  wellness: Flower2,
  grow: Leaf,
  create: Palette,
};

export function DivisionPage({ division }: { division: Division }) {
  const Icon = divisionIcons[division.slug];
  const accentStyle = { "--accent": division.accent } as CSSProperties;

  return (
    <main id="main-content">
      <section className="division-hero section-wrap" style={accentStyle}>
        <div className="division-hero-copy">
          <p className="eyebrow">
            STEAMIES <span aria-hidden="true">/</span> {division.name}
          </p>
          <h1>{division.tagline}</h1>
          <p className="division-intro">{division.intro}</p>
          <div className="button-row">
            <Link className="button button-dark" href="#collections">
              Explore {division.name} <span aria-hidden="true">↓</span>
            </Link>
            <Link className="text-link" href="/contact">
              Stay connected <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="division-hero-mark">
          <div className="division-image-wrap">
            <Image
              alt={`STEAMIES ${division.name} logo`}
              className="division-logo"
              fill
              priority
              sizes="(max-width: 760px) 90vw, 48vw"
              src={publicAsset(`/brand/divisions/${division.slug}.png`)}
            />
          </div>
          <div className="division-image-caption">
            <Icon aria-hidden="true" size={18} />
            <span>{division.summary}</span>
          </div>
        </div>
      </section>

      <section className="collection-section section-wrap" id="collections">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A world of possibility</p>
            <h2>Made for little moments that matter.</h2>
          </div>
          <p>
            We’re thoughtfully building this part of STEAMIES. These are
            directions we’re exploring—not products available to buy today.
          </p>
        </div>
        <div className="collection-grid" style={accentStyle}>
          {division.collections.map((collection, index) => (
            <ProductCard
              description={collection.description}
              index={index}
              key={collection.title}
              title={collection.title}
            />
          ))}
        </div>
      </section>

      {division.slug !== "learning" && (
        <section
          className="division-wip section-wrap"
          style={accentStyle}
        >
          <div className="division-wip-copy">
            <p className="eyebrow">Still taking shape</p>
            <h2>There’s more growing behind the scenes.</h2>
            <p>
              This part of STEAMIES is a work in progress. We’ll share updates
              as new ideas and future collections take shape.
            </p>
            <Link className="text-link" href="/contact">
              Stay connected <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <ComingSoonArtwork className="division-wip-artwork" />
        </section>
      )}

      <section className="division-feature section-wrap" style={accentStyle}>
        <div className="feature-mark">
          <Icon aria-hidden="true" size={34} strokeWidth={1.5} />
          <span className="feature-mark-line" />
          <span className="feature-mark-caption">Curiosity grows here</span>
        </div>
        <div className="feature-copy">
          <p className="eyebrow">{division.featureEyebrow}</p>
          <h2>{division.featureTitle}</h2>
          <p>{division.featureCopy}</p>
          <Link className="text-link" href="/contact">
            Keep me in the loop <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="division-note section-wrap">
        <div>
          <p className="eyebrow">Growing with intention</p>
          <h2>{division.secondaryTitle}</h2>
        </div>
        <div className="division-note-copy">
          <p>{division.secondaryCopy}</p>
          <ComingSoon />
        </div>
      </section>

      <section className="division-cta">
        <p className="eyebrow">A bright future, together</p>
        <h2>Be part of what’s growing.</h2>
        <p>
          STEAMIES is a work in progress. Follow along as each division takes
          shape.
        </p>
        <Link className="button button-light" href="/contact">
          Stay connected <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
