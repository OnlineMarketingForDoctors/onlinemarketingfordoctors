import Image from "next/image";
import type { CSSProperties } from "react";
import type { LogoItem } from "@/lib/content";

/* An endless strip of logos. The list is drawn twice so the loop has no seam;
   the copy is hidden from screen readers. Hover pauses it. */
export function Marquee({ logos, speed = 60, reverse = false, plain = false, label }: { logos: LogoItem[]; speed?: number; reverse?: boolean; plain?: boolean; label: string }) {
  const style = { "--dur": `${speed}s` } as CSSProperties;
  const row = (copy: boolean) => (
    <ul className="mq-row" aria-hidden={copy || undefined}>
      {logos.map((l) => (
        <li className="mq-chip" key={l.name}>
          <Image src={l.src} alt={copy ? "" : l.name} width={l.width} height={l.height} sizes="160px" unoptimized={l.src.endsWith(".svg")} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`mq${reverse ? " mq-rev" : ""}${plain ? " mq-plain" : ""}`} style={style} role="group" aria-label={label}>
      <div className="mq-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
