"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Search,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { divisions } from "@/lib/divisions";
import { publicAsset } from "@/lib/public-asset";

const searchItems = [
  ...divisions.map((division) => ({
    key: division.slug,
    name: division.name,
    href: division.path,
    tagline: division.tagline,
    content: [
      division.name,
      division.tagline,
      division.summary,
      division.intro,
      ...division.collections.flatMap((collection) => [
        collection.title,
        collection.description,
      ]),
    ]
      .join(" ")
      .toLowerCase(),
  })),
  {
    key: "learn-more",
    name: "Learn More",
    href: "/learn-more",
    tagline: "Meet the founders and team",
    content: "learn more about meet founders team company",
  },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = searchQuery.trim()
    ? searchItems.filter((item) =>
        item.content.includes(searchQuery.trim().toLowerCase()),
      )
    : [];

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          aria-label="STEAMIES home"
          className="brand-link"
          href="/"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src={publicAsset("/brand/wordmark.png")}
            alt="STEAMIES"
            width={210}
            height={42}
            priority
          />
        </Link>
        <div className="header-tools">
          <button
            aria-expanded={searchOpen}
            aria-label={searchOpen ? "Close search" : "Search"}
            className="header-icon-button"
            onClick={() => {
              setSearchOpen((open) => !open);
              setMenuOpen(false);
            }}
            type="button"
          >
            <Search aria-hidden="true" size={19} />
          </button>
          <button
            aria-label="Account coming soon"
            className="header-icon-button header-coming-soon"
            disabled
            title="Account coming soon"
            type="button"
          >
            <UserRound aria-hidden="true" size={19} />
          </button>
          <button
            aria-label="Cart coming soon"
            className="header-icon-button header-coming-soon"
            disabled
            title="Cart coming soon"
            type="button"
          >
            <ShoppingCart aria-hidden="true" size={19} />
          </button>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="menu-toggle"
            onClick={() => {
              setMenuOpen((open) => !open);
              setSearchOpen(false);
            }}
            type="button"
          >
            <span
              aria-hidden="true"
              className={`menu-icon${menuOpen ? " is-open" : ""}`}
            >
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
        <nav
          aria-label="Main navigation"
          className={`main-nav${menuOpen ? " is-open" : ""}`}
        >
          {divisions.map((division) => (
            <Link
              href={division.path}
              key={division.path}
              onClick={() => setMenuOpen(false)}
            >
              {division.name}
            </Link>
          ))}
          <Link href="/learn-more" onClick={() => setMenuOpen(false)}>
            Learn More
          </Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
          <div className="menu-shortcuts">
            <button disabled type="button">
              <UserRound aria-hidden="true" size={17} />
              Account
              <span>Coming soon</span>
            </button>
            <button disabled type="button">
              <ShoppingCart aria-hidden="true" size={17} />
              Cart
              <span>Coming soon</span>
            </button>
          </div>
        </nav>
        {searchOpen && (
          <div className="search-panel">
            <label htmlFor="site-search">Search STEAMIES</label>
            <input
              autoFocus
              id="site-search"
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Try learning, baby, or gardening"
              type="search"
              value={searchQuery}
            />
            {searchQuery.trim() && (
              <div aria-live="polite" className="search-results">
                {searchResults.length ? (
                  searchResults.map((division) => (
                    <Link
                      href={division.href}
                      key={division.key}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                    >
                      <strong>{division.name}</strong>
                      <span>{division.tagline}</span>
                    </Link>
                  ))
                ) : (
                  <p>No matching STEAMIES divisions found.</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
