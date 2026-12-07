import type { CSSProperties } from "react";

/** Inline style for a reveal delay: `<div className="rv" style={delay(".2s")}>`. */
export const delay = (d: string) => ({ "--d": d }) as CSSProperties;
