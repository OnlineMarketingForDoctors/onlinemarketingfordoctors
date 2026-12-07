"use client";

import { useId, useState, type ReactNode } from "react";
import { Chevron } from "../icons";

/* A "Read more" toggle: the hidden part slides open under the button. */
export function Expand({ label, less = "Show less", children, className = "" }: { label: string; less?: string; children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`xp ${className}${open ? " is-open" : ""}`}>
      <div className="xp-body" id={id} inert={!open}>
        <div>{children}</div>
      </div>
      <button type="button" className="xp-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {open ? less : label}
        <Chevron />
      </button>
    </div>
  );
}
