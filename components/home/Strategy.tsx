import Image from "next/image";
import Link from "next/link";
import type { HomeQuiz, HomeStrategy } from "@/lib/content";
import { ArrowIcon, ExpectIcon } from "../icons";
import { Paras } from "../RichText";
import { delay } from "./delay";
import { MonthText } from "./MonthText";

/* The close: the quiz card bridges into a dark band with the free session
   offer, the agenda, and Dr Hodgkinson's quote over the video-call photo. */
export function Strategy({ quiz, data }: { quiz: HomeQuiz; data: HomeStrategy }) {
  const t = data.testimonial;
  return (
    <section className="ss" aria-labelledby="ss-h">
      <div className="wrap">
        <div className="qz rv">
          <div className="qz-img">
            <Image src={quiz.image.src} alt={quiz.image.alt} width={quiz.image.width} height={quiz.image.height} sizes="(max-width: 860px) 92vw, 560px" />
            <div className="qz-score" aria-hidden="true">
              <svg viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.5" />
                <circle cx="18" cy="18" r="15.5" className="qz-arc" />
              </svg>
              <span className="num">2 min</span>
            </div>
          </div>
          <div className="qz-copy">
            <h2 className="t-h3">{quiz.heading}</h2>
            <Paras items={quiz.body} />
            <Link className="btn btn-black" href={quiz.cta.href} prefetch={false}>
              {quiz.cta.label}
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>

      <div className="ss-band">
        <div className="ss-media plx" aria-hidden="true">
          <Image src={data.image.src} alt="" fill sizes="100vw" />
        </div>
        <div className="wrap ss-grid">
          <div className="ss-copy">
            <p className="ss-scarcity rv">
              <span className="ss-dot" aria-hidden="true" />
              <MonthText text={data.scarcity} />
            </p>
            <h2 className="t-h1 rv" id="ss-h" style={delay(".05s")}>
              {data.heading}
            </h2>
            <p className="t-lead rv" style={delay(".1s")}>
              {data.body}
            </p>
            <Link className="btn btn-green btn-lg rv" style={delay(".15s")} href={data.cta.href} prefetch={false}>
              {data.cta.label}
              <ArrowIcon />
            </Link>
          </div>
          <div className="ss-side">
            <div className="ss-expect rv" style={delay(".1s")}>
              <h3>{data.expectHeading}</h3>
              <ul>
                {data.expect.map((e) => (
                  <li key={e.label}>
                    <span className="ss-ic">
                      <ExpectIcon name={e.icon} />
                    </span>
                    {e.label}
                  </li>
                ))}
              </ul>
            </div>
            <figure className="ss-quote rv" style={delay(".2s")}>
              <blockquote>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption>
                {t.photo && <Image src={t.photo.src} alt="" width={t.photo.width} height={t.photo.height} />}
                <span>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
