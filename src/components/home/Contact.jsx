import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";
import { links } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="overflow-hidden">
      <Reveal effect="wipe" duration={1.3}>
        <div className="bg-accent text-canvas">
          <div className="container grid gap-10 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <SplitHeading id="contact-title" className="text-display-lg">
                Get in touch
              </SplitHeading>
              <a
                href={links.email.href}
                className="mt-6 inline-block text-subhead font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-4 md:text-headline"
              >
                {links.email.text}
              </a>
            </div>
            <ul className="flex flex-wrap gap-3 lg:justify-end">
              {[links.github, links.linkedin].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="button-dark">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
