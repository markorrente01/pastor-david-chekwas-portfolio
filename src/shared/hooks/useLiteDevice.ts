import { useEffect, useState } from "react";

/** Phones, tablets, touch-first devices and reduced-motion users get the lightweight layout. */
const QUERY =
  "(max-width: 1023px), (pointer: coarse), (prefers-reduced-motion: reduce)";

export function isLiteDevice(): boolean {
  return typeof window !== "undefined" && window.matchMedia(QUERY).matches;
}

export function useLiteDevice(): boolean {
  const [lite, setLite] = useState(isLiteDevice);

  useEffect(() => {
    const query = window.matchMedia(QUERY);
    const update = () => setLite(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return lite;
}