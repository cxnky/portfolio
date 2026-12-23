import Link from "next/link";

export const metadata = { title: "Page not found | Connor Wright" };

export default function NotFound() {
  return (
    <main id="main" className="container flex min-h-svh flex-col items-start justify-center py-16">
      <h1 className="text-display-lg">Page not found</h1>
      <p className="mt-6 max-w-[34rem] text-subhead text-ink-muted">
        The page may have moved, or the address may be mistyped.
      </p>
      <Link href="/" className="link mt-8">
        Go to the homepage
      </Link>
    </main>
  );
}
