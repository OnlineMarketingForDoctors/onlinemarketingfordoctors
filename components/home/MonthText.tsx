"use client";

import { useEffect, useState } from "react";

/* Puts the visitor's current month into a "{month}" placeholder. The page is
   built statically, so the month is filled in the browser, not at build time. */
export function MonthText({ text }: { text: string }) {
  const [month, setMonth] = useState("this month");
  useEffect(() => {
    setMonth(new Date().toLocaleString("en", { month: "long" }));
  }, []);
  return <>{text.replace("{month}", month)}</>;
}
