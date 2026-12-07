import Image from "next/image";
import type { HomeInstagram } from "@/lib/content";
import { InstagramIcon, PlayIcon } from "../icons";
import { delay } from "./delay";
import { Expand } from "./Expand";

/* Post cards in a staggered row: photo, clinic, the opening line, and the
   rest of the caption behind "Read more". */
export function Instagram({ data }: { data: HomeInstagram }) {
  return (
    <section className="ig" aria-labelledby="ig-h">
      <div className="wrap">
        <div className="ig-head">
          <div>
            <p className="ig-kicker rv">
              <InstagramIcon />
              {data.kicker}
            </p>
            <h2 className="t-h2 rv" id="ig-h">
              {data.heading}
            </h2>
          </div>
          <a className="btn btn-black rv" href={data.profile.href} target="_blank" rel="noopener">
            <InstagramIcon />
            {data.profile.label}
          </a>
        </div>
        <div className="ig-grid">
          {data.posts.map((p, i) => {
            const [first, ...rest] = p.caption;
            return (
              <article className="ig-card rv" key={p.href} style={delay(`${i * 0.1}s`)}>
                <a className="ig-img" href={p.href} target="_blank" rel="noopener" aria-label={`View the ${p.clinic} ${p.kind} on Instagram`}>
                  <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} sizes="(max-width: 700px) 80vw, 300px" />
                  {p.kind === "reel" && (
                    <span className="ig-reel" aria-hidden="true">
                      <PlayIcon />
                    </span>
                  )}
                </a>
                <div className="ig-body">
                  <div className="ig-who">
                    {p.logo ? (
                      <span className="ig-logo">
                        <Image src={p.logo.src} alt="" width={p.logo.width} height={p.logo.height} sizes="80px" />
                      </span>
                    ) : (
                      <span className="ig-logo ig-logo-omd">OMD</span>
                    )}
                    <span>{p.clinic}</span>
                  </div>
                  <p className="ig-lead">{first}</p>
                  <Expand label="Read more" className="ig-more">
                    {rest.map((c) => (
                      <p key={c} className={c.startsWith("#") ? "ig-tags" : undefined}>
                        {c}
                      </p>
                    ))}
                  </Expand>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
