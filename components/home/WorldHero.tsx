import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { HomeHero, SiteSettings } from "@/lib/content";
import { WorldMap } from "./WorldMap";

/* Homepage hero: the world first, with clients pinned where
   they practise and the result each one got, then the headline. */
export function WorldHero({ hero, settings }: { hero: HomeHero; settings: SiteSettings }) {
  const { googleRating } = settings;
  return (
    <section className="hero hero-world" id="hero">
      <div className="hero-glow" aria-hidden="true" />

      <WorldMap cards={hero.cards} extraPins={hero.extraPins} showreel={hero.showreel} />

      <div className="wrap hero-head">
        <h1 className="t-display rv" style={{ "--d": ".5s" } as CSSProperties}>
          {hero.heading}
        </h1>
        <div className="hero-actions rv" style={{ "--d": ".6s" } as CSSProperties}>
          <Link className="btn btn-green btn-lg" href={hero.primaryCta.href}>
            {hero.primaryCta.label}
          </Link>
          <a className="btn btn-ghost btn-lg" href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </a>
        </div>
        <div className="hero-trust rv" style={{ "--d": ".7s" } as CSSProperties}>
          <Link className="badge badge-g" href={googleRating.href}>
            <Image className="g" src="/assets/brand/google-g.webp" alt="" width={34} height={34} />
            <span>
              <b>
                {googleRating.score}{" "}
                <span className="stars" aria-hidden="true">
                  ★★★★★
                </span>
              </b>
              <small>{googleRating.label}</small>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
