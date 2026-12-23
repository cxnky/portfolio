import Image from "next/image";
import CountUp from "@/components/motion/CountUp";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";
import TechList from "@/components/ui/TechList";

const Figure = ({ count, value }) => (count ? <CountUp {...count} /> : value);

export default function AsphaltFeature({ asphalt }) {
  const [users, ...figures] = asphalt.figures;

  return (
    <section id="projects" aria-labelledby="asphalt-title" className="bg-surface-1 py-20 md:py-28">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-20">
          <div>
            <Image src="/projects/asphalt.png" alt="" width={128} height={128} className="h-20 w-20 rounded" />
            <SplitHeading id="asphalt-title" className="mt-7 text-display-lg">
              Asphalt
            </SplitHeading>
          </div>
          <div>
            <p className="max-w-[34rem] text-subhead text-ink-muted">
              A Discord bot with music playback, a virtual economy and community features. I&apos;ve been building and
              running it since 2016.
            </p>
            <a href={asphalt.url} className="link mt-5 inline-block">
              Visit asphaltbot.com
            </a>
          </div>
        </div>

        <dl className="mt-14 md:mt-20">
          <div className="flex flex-col-reverse border-t-2 border-accent pt-6 sm:flex-row-reverse sm:items-baseline sm:justify-end sm:gap-5">
            <dt className="text-headline text-ink-muted">{users.label}</dt>
            <dd className="font-display text-display-xl text-accent"><Figure {...users} /></dd>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6 md:mt-14 md:gap-10">
            {figures.map((figure) => (
              <div key={figure.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-ink-muted [text-wrap:balance]">{figure.label}</dt>
                <dd className="font-display text-display-md tabular-nums"><Figure {...figure} /></dd>
              </div>
            ))}
          </div>
        </dl>

        <Reveal stagger={0.1} className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-3 lg:gap-12">
          {asphalt.sections.map((section) => (
            <div key={section.title} className="border-l-2 border-accent pl-5">
              <h3 className="text-card-title">{section.title}</h3>
              <p className="mt-3 max-w-[38rem] text-ink-muted">{section.body}</p>
            </div>
          ))}
        </Reveal>
        <TechList items={asphalt.technologies} className="mt-14" />
      </div>
    </section>
  );
}
