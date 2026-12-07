import Image from "next/image";
import Link from "next/link";
import type { HomeFramework } from "@/lib/content";
import { ArrowIcon } from "../icons";
import { delay } from "./delay";

/* Full-bleed clinic photo; a giant outlined 7 carries the framework. */
export function Framework({ data }: { data: HomeFramework }) {
  return (
    <section className="fw" aria-labelledby="fw-h">
      <div className="fw-media plx" aria-hidden="true">
        <Image src={data.image.src} alt="" fill sizes="100vw" />
      </div>
      <div className="wrap fw-in">
        <div className="fw-copy">
          <h2 className="t-h2 rv" id="fw-h">
            {data.heading}
          </h2>
          <p className="t-lead rv" style={delay(".1s")}>
            {data.body}
          </p>
          <div className="fw-ask rv" style={delay(".2s")}>
            <p>{data.ask}</p>
            <Link className="btn btn-green btn-lg" href={data.cta.href} prefetch={false}>
              {data.cta.label}
              <ArrowIcon />
            </Link>
          </div>
        </div>
        <div className="fw-mark" aria-hidden="true">
          <span className="fw-seven num">7</span>
          <span className="fw-label">{data.numeralLabel}</span>
        </div>
      </div>
    </section>
  );
}
