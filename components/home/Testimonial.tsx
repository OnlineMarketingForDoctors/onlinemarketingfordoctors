import Image from "next/image";
import type { HomeTestimonial } from "@/lib/content";
import { StarIcon } from "../icons";
import { delay } from "./delay";

/* A large rounded photo with the quote card overlapping its edge. */
export function Testimonial({ data }: { data: HomeTestimonial }) {
  const t = data.testimonial;
  return (
    <section className="ts" aria-labelledby="ts-h">
      <div className="wrap">
        <h2 className="t-h2 ts-h rv" id="ts-h">
          {data.heading}
        </h2>
        <div className="ts-stage">
          <div className="ts-photo rv">
            <Image src={data.image.src} alt={data.image.alt} width={data.image.width} height={data.image.height} sizes="(max-width: 900px) 100vw, 820px" />
          </div>
          <figure className="ts-card rv" style={delay(".15s")}>
            <div className="ts-stars" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <blockquote>
              <p>{t.quote}</p>
            </blockquote>
            <figcaption>
              <strong>{t.name}</strong>
              <span>{t.role}</span>
              {t.link && (
                <a href={t.link.href} target="_blank" rel="noopener">
                  {t.link.label}
                </a>
              )}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
