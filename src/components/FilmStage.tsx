"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";
import Texture from "./Texture";

type Film = { id: string; title?: string; vertical?: boolean; src: string; poster: string };

/**
 * Full-screen film hero. Shows a slowly pushing poster with the title and a pulsing orange play button;
 * clicking anywhere on the frame swaps it for the real player in the same frame. Multi-part projects get episode buttons.
 */
export default function FilmStage({
  title,
  badge,
  summary,
  cover,
  films,
}: {
  title: string;
  badge?: string;
  summary: string;
  cover?: StaticImageData;
  films: Film[];
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const film = films[index];

  // The player is already in the page (loading only its header), so playback starts inside the click.
  const start = () => {
    setPlaying(true);
    video.current?.play().catch(() => {});
  };

  return (
    <>
      <section aria-label={`${title}, ${film.title ?? "film"}`} className="relative h-svh min-h-[640px] overflow-hidden bg-black">
        <video
          ref={video}
          key={film.id}
          src={film.src}
          poster={film.poster}
          controls={playing}
          playsInline
          preload="auto"
          tabIndex={playing ? 0 : -1}
          className="absolute inset-0 h-full w-full bg-black object-contain"
        />
        {!playing && (
          <>
            <Image
              src={cover && index === 0 ? cover : film.poster}
              alt=""
              fill
              priority
              sizes="100vw"
              className="push object-cover brightness-[0.55]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
            <Texture />
            {/* The whole frame starts the film, not just the round button. */}
            <div aria-hidden="true" onClick={start} data-cursor="Play" className="absolute inset-0 z-[5] cursor-pointer" />
            <button
              type="button"
              onClick={start}
              data-cursor="Play"
              aria-label={`Play ${title}${film.title ? `, ${film.title}` : ""}`}
              className="group absolute left-1/2 top-[44%] z-10 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-burn text-black transition-transform hover:scale-105 sm:h-32 sm:w-32"
            >
              <span aria-hidden="true" className="absolute -inset-2.5 animate-ping rounded-full border-2 border-burn opacity-60 motion-reduce:hidden" />
              <svg width="34" height="34" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5l7.5 4.5L3 10.5z" fill="currentColor" /></svg>
            </button>
            <div onClick={start} className="absolute inset-x-4 bottom-8 z-10 flex cursor-pointer flex-wrap items-end justify-between gap-x-12 gap-y-6 sm:inset-x-10 sm:bottom-9">
              <div>
                {badge && <p className="mb-3.5 inline-block rounded-full border border-burn px-3.5 py-1.5 font-semibold text-burn">{badge}</p>}
                <h1
                  className={`display tracking-[-0.04em] ${
                    title.length > 12 ? "max-w-[14ch] text-[clamp(52px,7.5vw,150px)] leading-[0.88]" : "text-[clamp(84px,17vw,300px)] leading-[0.78]"
                  }`}
                >
                  <span className="rise">{title}</span>
                </h1>
              </div>
              <p className="max-w-[420px] font-serif text-[clamp(22px,2.2vw,30px)] italic leading-tight">{summary}</p>
            </div>
          </>
        )}
      </section>

      {films.length > 1 && (
        <div role="group" aria-label="Episodes" className="mx-auto flex max-w-[1800px] flex-wrap gap-3 px-4 pt-6 sm:px-10">
          {films.map((f, i) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                setPlaying(false);
              }}
              className={`min-h-12 rounded-full border-2 px-6 font-bold ${i === index ? "border-burn bg-burn text-black" : "border-bone hover:border-burn"}`}
            >
              {f.title ?? `Part ${i + 1}`}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
