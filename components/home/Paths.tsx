import Image from "next/image";
import Link from "next/link";
import type { HomePaths } from "@/lib/content";
import { ArrowIcon } from "../icons";
import { Paras } from "../RichText";
import { delay } from "./delay";

/* Two big photo cards, set off-step. The whole card is the link; the photo
   eases in and the button slides on hover. */
export function Paths({ data }: { data: HomePaths }) {
  return (
    <section className="pa" id="paths" aria-labelledby="pa-h">
      <div className="wrap">
        <div className="pa-head">
          <h2 className="t-h2 rv" id="pa-h">
            {data.heading}
          </h2>
          <div className="pa-intro rv" style={delay(".1s")}>
            <Paras items={data.intro} />
          </div>
        </div>
        <div className="pa-grid">
          {data.paths.map((p, i) => (
            <Link className="pa-card rv" href={p.cta.href} prefetch={false} key={p.title} style={delay(`${0.1 + i * 0.15}s`)}>
              <div className="pa-img">
                <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} sizes="(max-width: 860px) 92vw, 620px" />
              </div>
              <span className="pa-tag">{p.tag}</span>
              <div className="pa-copy">
                <h3>
                  {p.title} <span>{p.titleBreak}</span>
                </h3>
                <p>{p.body}</p>
                <span className="btn btn-green">
                  {p.cta.label}
                  <ArrowIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
