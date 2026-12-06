import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { HomeHero, SiteSettings } from "@/lib/content";
import { Showreel } from "../Showreel";
import { WorldMap } from "./WorldMap";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

/* Homepage hero: the headline beside the offer, then the world, with
   clients pinned where they practise and the result each one got. */
export function WorldHero({ hero, settings }: { hero: HomeHero; settings: SiteSettings }) {
  const { googleRating } = settings;
  return (
    <section className="hero hero-world" id="hero">
      <div className="hero-glow" aria-hidden="true" />

      <div className="wrap hero-head">
        <h1 className="t-display rv" style={delay(".1s")}>
          {hero.heading}
        </h1>

        <div className="hero-side">
          <p className="hero-sub rv" style={delay(".2s")}>
            {hero.subheading}
          </p>
          <p className="hero-lead rv" style={delay(".25s")}>
            {hero.ctaLead}
          </p>
          <div className="hero-actions rv" style={delay(".3s")}>
            <Link className="btn btn-green btn-lg" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </Link>
            <a className="btn btn-ghost btn-lg" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </a>
          </div>
          <div className="hero-trust rv" style={delay(".4s")}>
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
            <Showreel {...hero.showreel} />
          </div>
        </div>
      </div>

      <WorldMap cards={hero.cards} extraPins={hero.extraPins} />
    </section>
  );
}
