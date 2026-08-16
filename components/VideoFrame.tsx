import { heroVideo } from "@/lib/site";

/**
 * The hero video slot. Renders a real <video> once heroVideo.src is set;
 * until then, a styled placeholder holds the space.
 */
export function VideoFrame() {
  if (heroVideo.src) {
    return (
      <figure>
        <video
          controls
          preload="metadata"
          poster={heroVideo.poster || undefined}
          src={heroVideo.src}
          className="aspect-video w-full rounded-card bg-ink object-cover shadow-[0_32px_64px_-40px_rgba(16,17,19,0.5)]"
        />
        <figcaption className="mt-3 text-center text-[0.74rem] uppercase tracking-[0.12em] text-muted">
          {heroVideo.caption}
        </figcaption>
      </figure>
    );
  }

  return (
    <div className="relative flex aspect-video w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-card bg-ink shadow-[0_32px_64px_-40px_rgba(16,17,19,0.5)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(37,99,235,0.22),transparent_60%)]"
      />
      <span className="relative flex h-[72px] w-[72px] items-center justify-center rounded-full border border-white/20 bg-white/10">
        <svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true">
          <path d="M2 2.5v21c0 1.2 1.3 2 2.4 1.4l17-10.5c1-.6 1-2.1 0-2.8L4.4 1.1C3.3.5 2 1.3 2 2.5Z" fill="#fff" />
        </svg>
      </span>
      <p className="relative text-[1.05rem] font-semibold text-white">
        {heroVideo.caption}
      </p>
      <p className="absolute bottom-4 text-[0.66rem] uppercase tracking-[0.12em] text-white/35">
        placeholder — set heroVideo.src in lib/site.ts
      </p>
    </div>
  );
}
