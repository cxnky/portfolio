"use client";

import { useRef } from "react";
import { gsap, isBelowFold, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Server-renders the real figure, then counts up to it when it scrolls into view. */
export default function CountUp({ value, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const format = (n) => `${prefix}${Math.round(n)}${suffix}`;

  useGSAP(
    () => {
      const el = ref.current;
      gsap.matchMedia().add(MOTION_OK, () => {
        if (!isBelowFold(el)) return;
        const counter = { n: 0 };
        el.textContent = format(0);
        gsap.to(counter, {
          n: value,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => void (el.textContent = format(counter.n)),
        });
        return () => void (el.textContent = format(value));
      });
    },
    { scope: ref }
  );

  return (
    <span className="inline-grid tabular-nums">
      <span className="sr-only">{format(value)}</span>
      {/* Holds the final width, so the label beside it stays still */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {format(value)}
      </span>
      <span ref={ref} aria-hidden="true" className="col-start-1 row-start-1">
        {format(value)}
      </span>
    </span>
  );
}
