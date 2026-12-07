"use client";

import { useState, type ReactNode } from "react";

type Item = { q: string; a: ReactNode };

/* One answer open at a time; the first starts open. Answers slide open. */
export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="acc">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <div className={`acc-item${on ? " is-open" : ""}`} key={it.q}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`acc-${i}`} id={`acc-q-${i}`} onClick={() => setOpen(on ? null : i)}>
                <span className="acc-n num">{String(i + 1).padStart(2, "0")}</span>
                <span className="acc-q">{it.q}</span>
                <span className="acc-x" aria-hidden="true" />
              </button>
            </h3>
            <div className="acc-a" id={`acc-${i}`} role="region" aria-labelledby={`acc-q-${i}`} inert={!on}>
              <div>
                <div className="acc-a-in">{it.a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
