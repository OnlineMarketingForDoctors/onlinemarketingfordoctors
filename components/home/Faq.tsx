import Image from "next/image";
import Link from "next/link";
import type { HomeFaq } from "@/lib/content";
import { inline, Paras } from "../RichText";
import { Accordion } from "./Accordion";

/* Sticky photo collage on one side, the accordion on the other. */
export function Faq({ data }: { data: HomeFaq }) {
  return (
    <section className="fq" aria-labelledby="fq-h">
      <div className="wrap fq-grid">
        <div className="fq-side">
          <p className="fq-kicker rv">{data.kicker}</p>
          <h2 className="t-h2 rv" id="fq-h">
            {data.heading} <span>{data.headingBreak}</span>
          </h2>
          <div className="fq-photo rv">
            <Image src={data.image.src} alt={data.image.alt} width={data.image.width} height={data.image.height} sizes="(max-width: 900px) 60vw, 420px" />
            <div className="fq-aside">
              <p>{data.aside.text}</p>
              <Link className="btn btn-green" href={data.aside.cta.href} prefetch={false}>
                {data.aside.cta.label}
              </Link>
            </div>
          </div>
        </div>
        <div className="fq-list rv">
          <Accordion
            items={data.items.map((f) => ({
              q: f.q,
              a: (
                <>
                  <Paras items={f.a} />
                  {f.list && (
                    <ul>
                      {f.list.map((l) => (
                        <li key={l}>{inline(l)}</li>
                      ))}
                    </ul>
                  )}
                  {f.after && <Paras items={f.after} />}
                </>
              ),
            }))}
          />
        </div>
      </div>
    </section>
  );
}
