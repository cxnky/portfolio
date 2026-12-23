const sections = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

/** Follows the entrance in the page, then stays at the top. */
export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-hairline bg-canvas">
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-body font-bold max-[419px]:sr-only max-[419px]:focus:not-sr-only">
          Connor Wright
        </a>
        <nav aria-label="Main" className="max-[419px]:w-full">
          <ul className="flex justify-between gap-5 md:gap-9">
            {sections.map((section) => (
              <li key={section.href}>
                <a
                  href={section.href}
                  className="flex min-h-11 items-center text-ink-muted transition-colors duration-200 hover:text-accent"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
