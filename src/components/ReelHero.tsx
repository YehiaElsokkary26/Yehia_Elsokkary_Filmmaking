"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Texture from "./Texture";

/** Full-screen opening: the muted showreel loop, the name, a sound toggle and a link to the featured film. */
export default function ReelHero() {
  const video = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);

  // Autoplay is held back while a tab is hidden, so start the loop again whenever the page becomes visible.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    const start = () => {
      if (!document.hidden && v.paused) v.play().catch(() => {});
    };
    start();
    document.addEventListener("visibilitychange", start);
    return () => document.removeEventListener("visibilitychange", start);
  }, []);

  const toggle = () => {
    const v = video.current;
    const on = !sound;
    if (v) {
      v.muted = !on;
      if (on) v.play().catch(() => {});
    }
    setSound(on);
  };

  return (
    <section aria-label="Showreel" data-cursor="Play" className="relative h-svh min-h-[640px] overflow-hidden">
      <video
        ref={video}
        src="/media/reel.mp4"
        poster="/media/posters/reel-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Showreel: Making History, El Qanater, Klean Swim and THE WTVR"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/15 to-black" />
      <Texture />

      <div className="absolute inset-x-4 bottom-7 z-10 sm:inset-x-10 sm:bottom-9">
        <h1 className="display text-[clamp(84px,15.5vw,250px)]">
          <span className="rise">Yehia</span>
          <br />
          <span className="rise rise-2 display-i">Elsokkary</span>
        </h1>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <p className="max-w-[40ch] text-[17px] sm:text-[19px]">
            Creative director and filmmaker in Cairo. Campaigns, brand films and fashion for brands that want to be watched.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              aria-pressed={sound}
              className="inline-flex min-h-[60px] items-center gap-3 rounded-full border border-bone/50 bg-black/35 pl-3 pr-6 text-[17px] font-bold hover:border-burn"
            >
              <span className={`bars flex h-9 w-9 items-center justify-center gap-[3px] rounded-full bg-burn ${sound ? "bars-on" : ""}`} aria-hidden="true">
                <i /><i /><i /><i />
              </span>
              {sound ? "Sound on" : "Sound off"}
            </button>
            <Link
              href="#work"
              className="inline-flex min-h-[60px] items-center gap-3.5 rounded-full bg-bone pl-2.5 pr-7 text-[17px] font-bold text-black hover:bg-burn hover:text-black"
            >
              <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-burn" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 12 12"><path d="M3 1.5l7.5 4.5L3 10.5z" fill="#000" /></svg>
              </span>
              See the work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
