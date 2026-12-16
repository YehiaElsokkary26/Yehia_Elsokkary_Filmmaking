"use client";

import { useEffect, useRef } from "react";

/**
 * A muted loop that is always playing while it is on screen, and pauses (saving data) when it isn't.
 * Downloads nothing until it gets near the viewport.
 */
export default function AutoVideo({ src, poster, className }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = false;
    const sync = () => {
      if (onScreen && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const watcher = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      },
      { rootMargin: "200px" },
    );
    watcher.observe(v);
    document.addEventListener("visibilitychange", sync);
    return () => {
      watcher.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [src]);

  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className={className} />;
}
