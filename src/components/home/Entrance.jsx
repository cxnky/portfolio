"use client";

import { useRef } from "react";
import { links } from "@/data/portfolio";
import { ENTRANCE, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { name } from "@/lib/name-path";

const clamp = (n) => Math.min(Math.max(n, 0), 1);
const smooth = (t) => t * t * (3 - 2 * t);
/** Progress through the part of the scroll between `start` and `end`. */
const during = (p, start, end) => clamp((p - start) / (end - start));

/**
 * The name fills the screen, its letters turn into windows onto the intro behind, and
 * scrolling zooms through the upright of the h. See globals.css for the static version.
 */
export default function Entrance() {
  const section = useRef(null);
  const canvas = useRef(null);
  const caption = useRef(null);
  const intro = useRef(null);
  const trigger = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(ENTRANCE, () => {
        const root = section.current;
        const surface = canvas.current;
        const cover = root.querySelector(".entrance-cover");
        const svg = root.querySelector(".entrance-name");
        const context = surface.getContext("2d");
        if (!context) return;

        const letters = new Path2D(name.d);
        const { stem } = name;
        const dark = getComputedStyle(cover).backgroundColor;
        const light = getComputedStyle(svg).color;
        const state = { p: 0 };
        let view;

        const measure = () => {
          const box = surface.getBoundingClientRect();
          const rest = svg.getBoundingClientRect();
          const ratio = Math.min(window.devicePixelRatio || 1, 2);
          const width = Math.round(box.width * ratio);
          const height = Math.round(box.height * ratio);
          if (surface.width !== width || surface.height !== height) {
            surface.width = width;
            surface.height = height;
          }
          const scale = rest.width / name.width;
          view = {
            ratio,
            width: box.width,
            height: box.height,
            scale,
            // Centre of the stem while the name is at rest
            x: rest.left - box.left + (stem.x + stem.width / 2) * scale,
            y: rest.top - box.top + (stem.y + stem.height / 2) * scale,
            // Far enough in for the stem alone to cover the screen, whatever its shape
            zoom: (Math.max(box.width / stem.width, box.height / stem.height) * 1.1) / scale,
          };
        };

        const draw = () => {
          const { p } = state;
          const fill = 1 - during(p, 0.03, 0.2);
          const zoom = during(p, 0.06, 0.78);
          const text = during(p, 0.77, 0.94);
          const label = 1 - during(p, 0, 0.1);

          caption.current.style.opacity = label;
          caption.current.style.visibility = label ? "visible" : "hidden";
          intro.current.style.opacity = text;
          intro.current.style.transform = `translateY(${(1 - smooth(text)) * 3}rem)`;

          surface.style.visibility = zoom < 1 ? "visible" : "hidden";
          if (zoom === 1) return;

          // Growing by a constant factor per scroll step looks like a constant speed
          const scale = view.scale * view.zoom ** (zoom ** 1.35);
          const move = smooth(zoom);
          const x = view.x + (view.width / 2 - view.x) * move;
          const y = view.y + (view.height / 2 - view.y) * move;

          context.setTransform(view.ratio, 0, 0, view.ratio, 0, 0);
          context.globalCompositeOperation = "source-over";
          context.globalAlpha = 1;
          context.fillStyle = dark;
          context.clearRect(0, 0, view.width, view.height);
          context.fillRect(0, 0, view.width, view.height);

          context.translate(x, y);
          context.scale(scale, scale);
          context.translate(-(stem.x + stem.width / 2), -(stem.y + stem.height / 2));
          if (fill < 1) {
            context.globalCompositeOperation = "destination-out";
            context.fill(letters);
          }
          if (fill > 0) {
            context.globalCompositeOperation = "source-over";
            context.globalAlpha = fill;
            context.fillStyle = light;
            context.fill(letters);
          }
        };

        const refresh = () => {
          measure();
          draw();
        };
        refresh();
        root.dataset.live = "";

        const tween = gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: draw,
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.35 },
        });
        trigger.current = tween.scrollTrigger;
        // The stage changes size on rotation and when phone toolbars move
        const observer = new ResizeObserver(refresh);
        observer.observe(surface);

        return () => {
          observer.disconnect();
          trigger.current = null;
          delete root.dataset.live;
          caption.current?.removeAttribute("style");
          intro.current?.removeAttribute("style");
          surface.style.visibility = "hidden";
        };
      });
    },
    { scope: section }
  );

  // Tabbing to a link that is still behind the name opens the entrance
  const openForFocus = () => {
    const st = trigger.current;
    if (st && st.progress < 0.95) window.scrollTo({ top: st.end, behavior: "instant" });
  };

  return (
    <section
      ref={section}
      className="entrance"
      aria-label="Introduction"
      style={{ "--name-ratio": name.width / name.height }}
    >
      <div className="entrance-stage">
        <div className="entrance-cover bg-canvas">
          <div className="container flex h-svh min-h-[24rem] flex-col">
            <div className="flex flex-1 items-center pt-8">
              <h1 className="w-full">
                <span className="sr-only">Connor Wright</span>
                <svg
                  viewBox={`0 0 ${name.width} ${name.height}`}
                  aria-hidden="true"
                  className="entrance-name fill-current text-ink"
                >
                  <path d={name.d} />
                </svg>
              </h1>
            </div>
            <div ref={caption} className="flex items-baseline justify-between gap-6 pb-8 text-body-lg md:pb-10 md:text-subhead">
              <p className="text-ink-muted">Software developer</p>
              <a href="#experience" className="link pointer-events-auto">
                Skip to experience
              </a>
            </div>
          </div>
        </div>

        <div className="entrance-panel bg-accent text-canvas">
          <div className="entrance-panel-inner container flex items-center py-16">
            <div ref={intro} onFocus={openForFocus}>
              <p className="max-w-[17ch] font-display text-display-lg [text-wrap:balance]">
                I build backend systems that a lot of people rely on.
              </p>
              <p className="mt-6 max-w-[38rem] text-body-lg md:mt-8 md:text-subhead">
                At work, that&apos;s job boards for more than 200 clients. Outside work, it&apos;s Asphalt, a Discord bot with
                over 86 million users. Mostly in C#, .NET and SQL Server.
              </p>
              <ul className="mt-8 flex flex-wrap gap-3 md:mt-10">
                {[links.email, links.github, links.linkedin].map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="button-dark">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <canvas
          ref={canvas}
          aria-hidden="true"
          className="pointer-events-none invisible absolute inset-0 z-[1] h-full w-full"
        />
      </div>
    </section>
  );
}
