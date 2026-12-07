import Image from "next/image";
import Link from "next/link";
import type { HomeFounders } from "@/lib/content";
import { ArrowIcon } from "../icons";
import { delay } from "./delay";

/* Full-bleed portrait of the founders; the introduction is a card laid over
   the left of the photo, with their signatures and a floating result. */
export function Founders({ data }: { data: HomeFounders }) {
  return (
    <section className="fo" aria-labelledby="fo-h">
      <div className="fo-media plx">
        <Image src={data.image.src} alt={data.image.alt} fill sizes="100vw" />
      </div>
      <div className="wrap fo-in">
        <div className="fo-card rv">
          <p className="fo-kicker">{data.kicker}</p>
          <h2 id="fo-h">
            <span className="fo-hi">{data.hello}</span>
            <span className="t-h2">{data.heading}</span>
          </h2>
          <p className="fo-body">{data.body}</p>
          <div className="fo-sigs">
            {data.signatures.map((s) => (
              <Image key={s.src} src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="180px" />
            ))}
          </div>
          <Link className="btn btn-black" href={data.cta.href} prefetch={false}>
            {data.cta.label}
            <ArrowIcon />
          </Link>
        </div>
        <div className="fo-stat rv" style={delay(".25s")}>
          <span className="num">{data.stat.value}</span>
          <span>{data.stat.label}</span>
        </div>
      </div>
    </section>
  );
}
