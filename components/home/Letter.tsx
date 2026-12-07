import Image from "next/image";
import type { CSSProperties } from "react";
import { PhotoGallery } from "./PhotoGallery";
import type { HomeLetter } from "@/lib/content";
import { Paras } from "../RichText";

/* The letter reads down a narrow column while the event photos, pinned
   beside it, fan out as you scroll. The pull-quote breaks the column with
   the late-night photo, and the "more" wishes arrive one by one. */
export function Letter({ data }: { data: HomeLetter }) {
  return (
    <section className="lr" aria-labelledby="lr-h">
      <div className="wrap lr-grid">
        <div className="lr-side">
          <PhotoGallery photos={data.photos} />
        </div>

        <div className="lr-letter">
          <h2 className="t-h2 rv" id="lr-h">
            {data.heading}
          </h2>
          <p className="lr-salute rv">{data.salutation}</p>
          <div className="lr-body">
            <Paras items={data.intro} />
          </div>

          <figure className="lr-fog rv">
            <Image src={data.mood.src} alt={data.mood.alt} width={data.mood.width} height={data.mood.height} sizes="(max-width: 900px) 92vw, 640px" />
            <blockquote>
              <p>{data.pullQuote}</p>
            </blockquote>
          </figure>

          <div className="lr-body">
            <Paras items={data.body} />
          </div>
          <ul className="lr-wants">
            {data.wants.map((w, i) => (
              <li key={w} className="rv" style={{ "--d": `${i * 0.08}s` } as CSSProperties}>
                {w}
              </li>
            ))}
          </ul>
          <div className="lr-body lr-outro">
            <Paras items={data.outro} />
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="lr-next rv">
          <h3 className="t-h2">{data.next.heading}</h3>
          <div className="lr-next-body">
            <Paras items={data.next.body} />
          </div>
          <a className="lr-next-arrow" href="#paths" aria-label="Choose your path">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v16M5 13l7 7 7-7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
