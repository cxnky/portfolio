"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
/** Keep in step with the entrance media query in globals.css. */
export const ENTRANCE = "(prefers-reduced-motion: no-preference) and (min-height: 30rem)";

/** Anything already on screen when we hydrate stays put, so nothing blinks out and back. */
export const isBelowFold = (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

export { gsap, ScrollTrigger, SplitText, useGSAP };
