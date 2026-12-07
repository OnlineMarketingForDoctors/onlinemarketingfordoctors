import Image from "next/image";
import Link from "next/link";
import type { Footer as FooterData, SiteSettings } from "@/lib/content";
import { MailIcon, PhoneIcon } from "./icons";

export function Footer({ data, settings }: { data: FooterData; settings: SiteSettings }) {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-top">
          <div className="ft-brand">
            <Image src="/assets/brand/logo-omd-white.svg" alt={settings.name} width={200} height={42} unoptimized />
            <p>{data.blurb}</p>
            <a href={`tel:${settings.phone.tel}`}>
              <PhoneIcon />
              {settings.phone.display}
            </a>
            <a href={`mailto:${data.email}`}>
              <MailIcon />
              {data.email}
            </a>
          </div>
          {data.columns.map((c) => (
            <nav className="ft-col" key={c.heading} aria-label={c.heading}>
              <h2>{c.heading}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} prefetch={false}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="ft-bottom">
          <p>
            © {new Date().getFullYear()} {settings.name}
          </p>
          <ul>
            {data.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} prefetch={false}>
                  {l.label}
                </Link>
              </li>
            ))}
            {data.social.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
