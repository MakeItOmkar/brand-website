export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Loading">
      <span className="sr-only">Loading…</span>
      <span className="flex items-center gap-2">
        <span className="size-2.5 animate-ping rounded-full bg-primary/80" />
        <span className="size-2.5 animate-ping rounded-full bg-primary/60 [animation-delay:150ms]" />
        <span className="size-2.5 animate-ping rounded-full bg-primary/40 [animation-delay:300ms]" />
      </span>
    </div>
  );
}
