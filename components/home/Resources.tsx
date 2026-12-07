import Image from "next/image";
import Link from "next/link";
import type { HomeResources } from "@/lib/content";
import { ArrowIcon } from "../icons";
import { delay } from "./delay";
import { Tilt } from "./Tilt";

/* Three cards, each a little askew, that tilt toward the pointer. */
export function Resources({ data }: { data: HomeResources }) {
  return (
    <section className="rs" aria-labelledby="rs-h">
      <div className="rs-glow" aria-hidden="true" />
      <div className="wrap">
        <div className="rs-head">
          <h2 className="t-h2 rv" id="rs-h">
            <span className="rs-kicker">{data.kicker}</span> {data.heading}
          </h2>
          <p className="t-lead rv" style={delay(".1s")}>
            {data.intro}
          </p>
        </div>
        <div className="rs-grid">
          {data.items.map((r, i) => (
            <div className="rs-slot rv" key={r.title} style={delay(`${0.1 + i * 0.12}s`)}>
              <Tilt className="rs-tilt">
                <Link className="rs-card" href={r.cta.href} prefetch={false}>
                  <div className="rs-img">
                    <Image src={r.image.src} alt={r.image.alt} width={r.image.width} height={r.image.height} sizes="(max-width: 860px) 80vw, 360px" />
                  </div>
                  <span className="rs-kind">{r.kind}</span>
                  <h3>{r.title}</h3>
                  <span className="rs-cta">
                    {r.cta.label}
                    <ArrowIcon />
                  </span>
                </Link>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
