import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="type-caption text-primary">Error 404</p>
      <h1 className="type-h1">
        Signal Lost<span className="text-accent-gradient">.</span>
      </h1>
      <p className="max-w-md text-muted-foreground">
        The page you are looking for does not exist or has been moved. Let&apos;s
        get you back on course.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="motion-button type-button rounded-[0.5rem] bg-gradient-to-br from-[#d0bcff] to-[#6d3bd7] px-6 py-3 text-white hover:shadow-[0_0_20px_rgba(109,59,215,0.5)]"
        >
          Return Home
        </Link>
        <Link
          href="/contact"
          className="motion-button type-button rounded-[0.5rem] border border-border bg-white/[0.03] px-6 py-3 text-foreground hover:bg-white/5"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
