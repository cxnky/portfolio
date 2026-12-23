import Image from "next/image";
import CountUp from "@/components/motion/CountUp";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";
import TechList from "@/components/ui/TechList";

export default function OtherProjects({ featured, inProgress, epicOres }) {
  return (
    <section aria-labelledby="other-projects-title" className="py-20 md:py-28">
      <div className="container">
        <SplitHeading id="other-projects-title" className="text-display-md">
          Other projects
        </SplitHeading>

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <Reveal>
            <article className="grid overflow-hidden rounded bg-surface-2 sm:grid-cols-[14rem_1fr]">
              <div className="flex items-center justify-center bg-white p-8">
                <Image
                  src={featured.image.src}
                  alt=""
                  width={featured.image.width}
                  height={featured.image.height}
                  className="h-40 w-auto sm:h-52"
                />
              </div>
              <div className="p-7 md:p-9">
                <h3 className="text-headline">{featured.title}</h3>
                <p className="mt-4 text-body-lg text-ink-muted">{featured.description}</p>
                <TechList items={featured.technologies} className="mt-6" />
                <a href={featured.url} className="link mt-7 inline-block">
                  Visit Watchtower
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal stagger={0.1} className="space-y-9">
            {inProgress.map((project) => (
              <article key={project.title} className="border-t border-hairline-strong pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-card-title">{project.title}</h3>
                  <p className="text-body-sm text-accent">In progress</p>
                </div>
                <p className="mt-3 text-ink-muted">{project.description}</p>
                <TechList items={project.technologies} className="mt-4" />
              </article>
            ))}
          </Reveal>
        </div>

        <article className="mt-16 grid gap-8 border-t border-hairline-strong pt-10 md:mt-20 md:pt-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <p>
            <span className="block font-display text-display-lg text-accent">
              <CountUp {...epicOres.figure} />
            </span>
            <span className="mt-2 block text-ink-muted">{epicOres.label}</span>
          </p>
          <div className="max-w-[42rem]">
            <h3 className="text-headline">{epicOres.title}</h3>
            <p className="mt-4 text-body-lg text-ink">{epicOres.summary}</p>
            <p className="mt-4 text-body-lg text-ink-muted">{epicOres.story}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
