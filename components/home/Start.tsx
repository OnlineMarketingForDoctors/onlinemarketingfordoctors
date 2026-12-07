import Image from "next/image";
import Link from "next/link";
import type { HomeStart } from "@/lib/content";
import { ArrowIcon } from "../icons";
import { delay } from "./delay";

/* Deep green band; a layered trio of photos beside a 12-month timeline. */
export function Start({ data }: { data: HomeStart }) {
  const [a, b, c] = data.images;
  return (
    <section className="st" aria-labelledby="st-h">
      <div className="wrap st-grid">
        <div className="st-copy">
          <h2 className="t-h1 rv" id="st-h">
            {data.heading}
          </h2>
          <h3 className="t-h3 rv" style={delay(".1s")}>
            {data.subheading}
          </h3>
          <ol className="st-line rv" style={delay(".15s")} aria-hidden="true">
            {["Today", "3 months", "6 months", "12 months"].map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ol>
          <p className="rv" style={delay(".2s")}>
            {data.body}
          </p>
          <Link className="btn btn-green btn-lg rv" style={delay(".25s")} href={data.cta.href} prefetch={false}>
            {data.cta.label}
            <ArrowIcon />
          </Link>
        </div>
        <div className="st-visual">
          <div className="st-img st-b rv">
            <Image src={b.src} alt={b.alt} width={b.width} height={b.height} sizes="(max-width: 900px) 55vw, 380px" />
          </div>
          <div className="st-img st-a rv" style={delay(".15s")}>
            <Image src={a.src} alt={a.alt} width={a.width} height={a.height} sizes="(max-width: 900px) 50vw, 340px" />
          </div>
          <div className="st-img st-c rv" style={delay(".3s")}>
            <Image src={c.src} alt={c.alt} width={c.width} height={c.height} sizes="(max-width: 900px) 50vw, 320px" />
          </div>
        </div>
      </div>
    </section>
  );
}
