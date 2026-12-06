"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef } from "react";
import type { CSSProperties } from "react";
import type { HomeHero } from "@/lib/content";
import { mapPosition } from "@/lib/map";
import { Showreel } from "../Showreel";

type Props = Pick<HomeHero, "cards" | "extraPins" | "showreel">;

export function WorldMap({ cards, extraPins, showreel }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // one pin per city, whether or not it has a card
  const pins = useMemo(() => {
    const seen = new Map<string, { x: number; y: number }>();
    for (const c of cards) seen.set(c.client.city, mapPosition(c.client.location));
    for (const p of extraPins) seen.set(p.city, mapPosition(p.location));
    return [...seen.entries()];
  }, [cards, extraPins]);

  // a line from each card's headshot to its city, following the cards as they drift
  useEffect(() => {
    const map = mapRef.current;
    const svg = svgRef.current;
    if (!map || !svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lines = Array.from(svg.querySelectorAll("line"));
    const avatars = Array.from(map.querySelectorAll<HTMLElement>(".fc .fc-avatar"));
    let raf = 0;
    let visible = true;

    const draw = () => {
      raf = 0;
      if (getComputedStyle(svg).display === "none") return;
      const box = map.getBoundingClientRect();
      cards.forEach((card, i) => {
        const pin = mapPosition(card.client.location);
        const px = (pin.x / 100) * box.width;
        const py = (pin.y / 100) * box.height;
        const a = avatars[i].getBoundingClientRect();
        const ax = a.left + a.width / 2 - box.left;
        const ay = a.top + a.height / 2 - box.top;
        // start at the rim of the headshot, not its centre
        const dx = px - ax, dy = py - ay;
        const d = Math.hypot(dx, dy) || 1;
        const r = a.width / 2 + 4;
        const l = lines[i];
        l.setAttribute("x1", (ax + (dx / d) * r).toFixed(1));
        l.setAttribute("y1", (ay + (dy / d) * r).toFixed(1));
        l.setAttribute("x2", px.toFixed(1));
        l.setAttribute("y2", py.toFixed(1));
      });
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    });
    io.observe(map);
    window.addEventListener("resize", kick);
    kick();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", kick);
    };
  }, [cards]);

  return (
    <div className="globe rv" style={{ "--d": ".35s" } as CSSProperties} role="group" aria-label="Clients we work with around the world, and their results">
      <div className="globe-map" ref={mapRef}>
        <Image className="globe-img" src="/assets/world-map.svg" alt="" width={1000} height={389} priority unoptimized />
        <svg className="tethers" ref={svgRef} aria-hidden="true">
          {cards.map((c) => (
            <line key={c.client._id} />
          ))}
        </svg>

        <div className="pins" aria-hidden="true">
          {pins.map(([city, p]) => (
            <span key={city} className="pin" title={city} style={{ left: `${p.x}%`, top: `${p.y}%` }} />
          ))}
        </div>

        <ul className="cards">
          {cards.map((card, i) => {
            const { client } = card;
            const h = client.highlight;
            return (
              <li
                key={client._id}
                className={`fc rv${card.avatarRight ? " lt" : ""}`}
                data-placeholder={client.placeholder || undefined}
                style={
                  {
                    "--x": `${card.x}%`,
                    "--y": `${card.y}%`,
                    "--rot": `${card.rot}deg`,
                    "--dur": `${card.dur}s`,
                    "--del": `${card.delay}s`,
                    "--d": `${0.6 + i * 0.1}s`,
                  } as CSSProperties
                }
              >
                <span className="fc-avatar">
                  <Image src={client.headshot} alt="" width={440} height={440} sizes="64px" />
                </span>
                <span className="fc-quote">
                  <span className="fc-stat">
                    {h._type === "stat" ? (
                      <>
                        <b>{h.value}</b>
                        {h.label}
                      </>
                    ) : (
                      <q>{h.text}</q>
                    )}
                  </span>
                  <span className="fc-who">
                    <b>{client.doctor}</b>
                    <small>
                      {client.clinic}, {client.city}, {client.country}
                    </small>
                  </span>
                </span>
              </li>
            );
          })}
        </ul>

        {/* the showreel sits on the empty ocean south-west of South America on
            desktop, and under the cards on phones */}
        <div className="globe-foot">
          <Showreel {...showreel} />
        </div>
      </div>
    </div>
  );
}
