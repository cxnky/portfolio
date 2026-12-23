import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";
import TechList from "@/components/ui/TechList";
import { calculateDuration, formatDate } from "@/utils/date";

export default function ExperienceList({ experience }) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-20 md:py-28">
      <div className="container">
        <SplitHeading id="experience-title" className="text-display-lg">
          Experience
        </SplitHeading>

        <ol className="mt-12 md:mt-16">
          {experience.map(({ company, role, startDate, endDate, logo, points, technologies }) => (
            <li key={company} className="border-t border-hairline-strong py-10 md:py-14">
              <Reveal className="grid gap-7 lg:grid-cols-[17rem_1fr] lg:gap-16">
                <div className="flex items-center gap-5 lg:flex-col lg:items-start">
                  <div className="flex h-20 w-36 shrink-0 items-center justify-center rounded bg-white p-4 lg:h-24 lg:w-44">
                    <Image src={logo.src} alt="" width={logo.width} height={logo.height} className="max-h-full w-auto object-contain" />
                  </div>
                  <p className="tabular-nums text-ink-muted">
                    {formatDate(startDate)} to {endDate === "Present" ? "present" : formatDate(endDate)}
                    {/* The page is built once, so a running total for the current job would go stale */}
                    {endDate !== "Present" && (
                      <span className="block text-ink-subtle">{calculateDuration(startDate, endDate)}</span>
                    )}
                  </p>
                </div>
                <div>
                  <h3 className="text-headline">{company}</h3>
                  <p className="mt-1 text-subhead text-accent">{role}</p>
                  <ul className="mt-6 max-w-[42rem] space-y-3 text-body-lg text-ink-muted">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <TechList items={technologies} className="mt-7 max-w-[42rem]" />
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
