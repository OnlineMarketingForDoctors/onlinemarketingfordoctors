import Image from "next/image";
import type { HomeGlobal } from "@/lib/content";
import { CheckIcon } from "../icons";
import { delay } from "./delay";
import { Marquee } from "./Marquee";

/* Full-bleed conference photo; the promise sits on a glass panel over it,
   with the 3X card floating off its corner. Client logos run along the foot. */
export function GlobalReach({ data }: { data: HomeGlobal }) {
  return (
    <section className="gl" aria-labelledby="gl-h">
      <div className="gl-media plx" aria-hidden="true">
        <Image src={data.image.src} alt="" fill sizes="100vw" />
      </div>
      <div className="wrap gl-in">
        <div className="gl-copy">
          <h2 className="t-h2 rv" id="gl-h">
            {data.heading}
          </h2>
          <p className="gl-sub rv" style={delay(".1s")}>
            {data.subheading}
          </p>
        </div>
        <div className="gl-panel rv" style={delay(".15s")}>
          <ul className="gl-points">
            {data.points.map((p, i) => (
              <li key={p} className="rv" style={delay(`${0.25 + i * 0.1}s`)}>
                <span className="gl-tick">
                  <CheckIcon />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="gl-stat">
            <span className="num">{data.stat.value}</span>
            <span>{data.stat.label}</span>
          </div>
        </div>
      </div>
      <div className="gl-clients">
        <p className="wrap gl-clients-h">{data.clientsLabel}</p>
        <Marquee logos={data.clientLogos} label={data.clientsLabel} speed={80} reverse />
      </div>
    </section>
  );
}
