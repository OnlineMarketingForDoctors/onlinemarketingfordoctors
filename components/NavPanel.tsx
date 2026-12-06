import NextLink from "next/link";
import { Fragment } from "react";
import type { ComponentProps, CSSProperties } from "react";
import type { Link as NavLink, NavColumn, NavItem } from "@/lib/content";

/* No prefetching: a hundred menu links would each be fetched as they render. */
function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}

/* The contents of one menu section: used in the desktop panel and the drawer. */

function Links({ links }: { links: NavLink[] }) {
  return (
    <ul className="mlinks">
      {links.map((l) =>
        l.href ? (
          <li key={l.label}>
            <Link href={l.href}>{l.label}</Link>
            {l.children && <Links links={l.children} />}
          </li>
        ) : (
          <li key={l.label} className="mgroup">
            {l.label}
            {l.children && <Links links={l.children} />}
          </li>
        ),
      )}
    </ul>
  );
}

function Column({ column }: { column: NavColumn }) {
  if (column._type === "locations") {
    const { heading, regions } = column.locations;
    return (
      <div className="mlocs">
        <p className="mhead">{heading}</p>
        <dl>
          {regions.map((r) => (
            <div key={r.label} className="mloc">
              <dt>{r.href ? <Link href={r.href}>{r.label}</Link> : r.label}</dt>
              <dd>
                {r.cities.map((c, i) => (
                  <Fragment key={c.label}>
                    {i > 0 && ", "}
                    <Link href={c.href ?? "#"}>{c.label}</Link>
                  </Fragment>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
  return (
    <div>
      {column.groups.map((g, i) => (
        <div key={g.heading ?? i}>
          {g.heading && <p className="mhead">{g.headingHref ? <Link href={g.headingHref}>{g.heading}</Link> : g.heading}</p>}
          <Links links={g.links} />
        </div>
      ))}
    </div>
  );
}

export function NavPanel({ item }: { item: NavItem }) {
  if (item.panel === "sm") {
    return (
      <>
        {item.columns.map((c, i) => (
          <Column key={i} column={c} />
        ))}
      </>
    );
  }
  // the locations column needs more room than a list of links
  const tracks: string[] = item.columns.map((c) => (c._type === "locations" ? "minmax(0,1.5fr)" : "minmax(0,1fr)"));
  if (item.feature) tracks.push("minmax(0,.9fr)");
  return (
    <div className="mcols" style={{ "--tracks": tracks.join(" ") } as CSSProperties}>
      {item.columns.map((c, i) => (
        <Column key={i} column={c} />
      ))}
      {item.feature && (
        <Link className="mfeature" href={item.feature.href}>
          <span className="mfeature-n">{item.feature.number}</span>
          <span className="mfeature-t">{item.feature.text}</span>
          <span className="mfeature-cta">{item.feature.cta}</span>
        </Link>
      )}
    </div>
  );
}
