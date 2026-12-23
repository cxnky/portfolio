"use client";

import { useRef } from "react";
import { gsap, isBelowFold, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * Fades content up, or wipes it in behind an angled edge, as it scrolls into view.
 * `stagger` animates the direct children one after another.
 */
export default function Reveal({ children, className, effect = "rise", stagger, duration = 0.9 }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const root = ref.current;
      gsap.matchMedia().add(MOTION_OK, () => {
        if (!isBelowFold(root)) return;
        // Opacity only, never visibility: links must stay reachable by keyboard before they reveal
        const [from, to] =
          effect === "wipe"
            ? [
                { clipPath: "polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)" },
                { clipPath: "polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)" },
              ]
            : [{ y: 48, opacity: 0 }, { y: 0, opacity: 1 }];

        gsap.fromTo(stagger ? root.children : root, from, {
          ...to,
          duration,
          stagger,
          ease: "expo.out",
          clearProps: "all",
          scrollTrigger: { trigger: root, start: "top 88%", once: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
