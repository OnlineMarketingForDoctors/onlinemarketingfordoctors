import Image from "next/image";
import Link from "next/link";
import type { HomeWhy } from "@/lib/content";
import { ArrowIcon } from "../icons";
import { Paras } from "../RichText";
import { delay } from "./delay";
import { Expand } from "./Expand";

/* Dark editorial spread: the easel photo tall on the left with the van Gogh
   fact pinned to it; the copy, with the full story behind "Read more". */
export function Why({ data }: { data: HomeWhy }) {
  return (
    <section className="wy" aria-labelledby="wy-h">
      <div className="wrap wy-grid">
        <div className="wy-visual rv">
          <div className="wy-img">
            <Image src={data.image.src} alt={data.image.alt} width={data.image.width} height={data.image.height} sizes="(max-width: 900px) 92vw, 520px" />
          </div>
          <div className="wy-fact" style={delay(".2s")}>
            <span className="num">{data.fact.value}</span>
            <span>{data.fact.label}</span>
          </div>
        </div>
        <div className="wy-copy">
          <p className="wy-kicker rv">{data.kicker}</p>
          <h2 className="t-h2 rv" id="wy-h">
            {data.heading}
          </h2>
          <div className="wy-body rv" style={delay(".1s")}>
            <Paras items={data.body} />
          </div>
          <Expand label={data.more.label} className="wy-more">
            <h3 className="t-h3">{data.more.heading}</h3>
            <Paras items={data.more.body} />
            <Link className="btn btn-green" href={data.more.cta.href} prefetch={false}>
              {data.more.cta.label}
              <ArrowIcon />
            </Link>
          </Expand>
        </div>
      </div>
    </section>
  );
}
