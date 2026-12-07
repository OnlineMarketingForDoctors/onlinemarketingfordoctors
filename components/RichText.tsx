import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/*
 * Renders the small inline markup used in content paragraphs:
 * [label](href) for links and **text** for bold. With Sanity this
 * becomes a Portable Text serializer.
 */
const TOKEN = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

export function inline(text: string): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      out.push(
        href.startsWith("/") ? (
          <Link key={m.index} href={href} prefetch={false}>
            {m[1]}
          </Link>
        ) : (
          <a key={m.index} href={href} target="_blank" rel="noopener">
            {m[1]}
          </a>
        ),
      );
    } else out.push(<strong key={m.index}>{m[3]}</strong>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out.map((n, i) => <Fragment key={i}>{n}</Fragment>);
}

export function Paras({ items, className }: { items: string[]; className?: string }) {
  return (
    <>
      {items.map((p, i) => (
        <p key={i} className={className}>
          {inline(p)}
        </p>
      ))}
    </>
  );
}
