"use client";

import { useRef, type ReactNode } from "react";

/* Tilts a card toward the pointer (mouse and pen only) and lights it where the pointer is. */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType === "touch" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        ref.current.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
        ref.current.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
        ref.current.style.setProperty("--mx", `${x * 100}%`);
        ref.current.style.setProperty("--my", `${y * 100}%`);
      }}
      onPointerLeave={() => {
        ref.current?.style.removeProperty("--rx");
        ref.current?.style.removeProperty("--ry");
      }}
    >
      {children}
    </div>
  );
}
