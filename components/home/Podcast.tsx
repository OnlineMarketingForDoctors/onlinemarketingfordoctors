import Image from "next/image";
import Link from "next/link";
import type { HomePodcast } from "@/lib/content";
import { ArrowIcon, PlayIcon } from "../icons";
import { delay } from "./delay";

/* The guest collage, with the phone and a studio still floating over it. */
export function Podcast({ data }: { data: HomePodcast }) {
  return (
    <section className="pc" aria-labelledby="pc-h">
      <div className="wrap pc-grid">
        <div className="pc-visual">
          <div className="pc-collage rv">
            <Image src={data.collage.src} alt={data.collage.alt} width={data.collage.width} height={data.collage.height} sizes="(max-width: 900px) 92vw, 680px" />
          </div>
          <div className="pc-studio rv" style={delay(".2s")}>
            <Image src={data.studio.src} alt={data.studio.alt} width={data.studio.width} height={data.studio.height} sizes="220px" />
          </div>
          <div className="pc-phone rv" style={delay(".3s")}>
            <Image src={data.phone.src} alt={data.phone.alt} width={data.phone.width} height={data.phone.height} sizes="200px" />
          </div>
        </div>
        <div className="pc-copy">
          <p className="pc-kicker rv">
            <span className="pc-wave" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            {data.kicker}
          </p>
          <h2 className="t-h2 rv" id="pc-h">
            {data.heading}
          </h2>
          <p className="rv" style={delay(".1s")}>
            {data.body}
          </p>
          <Link className="btn btn-black btn-lg rv" style={delay(".2s")} href={data.cta.href} prefetch={false}>
            <PlayIcon />
            {data.cta.label}
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
