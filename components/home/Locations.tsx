import Image from "next/image";
import Link from "next/link";
import type { HomeLocations } from "@/lib/content";
import { MailIcon, PhoneIcon, PinIcon } from "../icons";
import { delay } from "./delay";

/* City photo cards; the address panel rises over the photo on hover and focus. */
export function Locations({ data }: { data: HomeLocations }) {
  return (
    <section className="lo" aria-labelledby="lo-h">
      <div className="wrap">
        <div className="lo-head">
          <h2 className="t-h2 rv" id="lo-h">
            {data.heading}
          </h2>
          <div className="rv" style={delay(".1s")}>
            <p>{data.body}</p>
            <a className="lo-mail" href={`mailto:${data.email}`}>
              <MailIcon />
              {data.email}
            </a>
          </div>
        </div>
        <div className="lo-grid">
          {data.offices.map((o, i) => (
            <article className="lo-card rv" key={o.city} style={delay(`${i * 0.1}s`)}>
              <Image src={o.image.src} alt={o.image.alt} fill sizes="(max-width: 700px) 85vw, (max-width: 1100px) 45vw, 300px" />
              <div className="lo-info">
                <h3>
                  {o.href ? (
                    <Link href={o.href} prefetch={false}>
                      {o.city}
                    </Link>
                  ) : (
                    o.city
                  )}
                </h3>
                <p className="lo-country">{o.country}</p>
                <div className="lo-more">
                  <div>
                  <p className="lo-addr">
                    <PinIcon />
                    <span>
                      {o.lines.map((l) => (
                        <span key={l}>{l}</span>
                      ))}
                    </span>
                  </p>
                  {o.phone && (
                    <a className="lo-tel" href={`tel:${o.phone.tel}`}>
                      <PhoneIcon />
                      {o.phone.display}
                    </a>
                  )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
