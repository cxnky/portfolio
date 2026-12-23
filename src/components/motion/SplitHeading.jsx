"use client";

import { useRef } from "react";
import { gsap, isBelowFold, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

/** A heading whose lines rise from behind a mask as it scrolls into view. */
export default function SplitHeading({ children, className, id }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      gsap.matchMedia().add(MOTION_OK, () => {
        if (!isBelowFold(el)) return;
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          // Keeps descenders clear of the line masks
          linesClass: "pb-[0.14em] -mb-[0.14em]",
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              stagger: 0.09,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        });
        return () => split.revert();
      });
    },
    { scope: ref }
  );

  return (
    <h2 ref={ref} id={id} className={className}>
      {children}
    </h2>
  );
}
