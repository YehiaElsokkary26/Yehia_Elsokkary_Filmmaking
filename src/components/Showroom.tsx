"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { posterSrc, videoSrc } from "@/content/projects";

const shuffled = <T,>(list: T[]) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/**
 * Plays a project's landscape clips one after another in a random order, reshuffling after each round.
 * It runs muted while on screen; visitors can turn sound on, jump to a clip or shuffle again.
 */
export default function Showroom({
  title,
  clips,
  label = "The Showroom",
  vertical = false,
  keepFirst = false,
}: {
  title: string;
  clips: string[];
  label?: string;
  /** 9:16 clips, shown in a tall player. */
  vertical?: boolean;
  /** Always open on the first clip; the rest are shuffled. */
  keepFirst?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const [order, setOrder] = useState(clips);
  const [pos, setPos] = useState(0);
  const [sound, setSound] = useState(false);
  const current = order[pos];

  // Shuffle once the page is in the browser (the server always renders the original order).
  useEffect(() => {
    const id = requestAnimationFrame(() => setOrder(keepFirst ? [clips[0], ...shuffled(clips.slice(1))] : shuffled(clips)));
    return () => cancelAnimationFrame(id);
  }, [clips, keepFirst]);

  // Play only while the player is on screen.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting && !calm;
        if (visible.current) video.current?.play().catch(() => {});
        else video.current?.pause();
      },
      { threshold: 0.35 },
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (visible.current) video.current?.play().catch(() => {});
  }, [current]);

  const next = () => {
    if (pos + 1 < order.length) return setPos(pos + 1);
    // New round: reshuffle, and don't repeat the clip that just ended.
    let again = shuffled(clips);
    if (again[0] === current && again.length > 1) again = [...again.slice(1), again[0]];
    setOrder(again);
    setPos(0);
  };

  return (
    <div ref={box}>
      {/* The clips carry a 4:3 picture inside a wider file; a 4:3 box with cover crops the black side bars. */}
      <div className={`relative mx-auto overflow-hidden bg-black ${vertical ? "aspect-[9/16] max-w-[440px]" : "aspect-[4/3] max-w-[1200px]"}`}>
        <video
          ref={video}
          src={videoSrc(current)}
          poster={posterSrc(current)}
          muted={!sound}
          playsInline
          preload="metadata"
          onEnded={next}
          aria-label={`${title}, ${label}, clip ${clips.indexOf(current) + 1} of ${clips.length}`}
          className="h-full w-full object-cover"
        />
      </div>
      <div className={`flex flex-wrap items-center justify-between gap-3 pt-4 ${vertical ? "mx-auto max-w-[440px]" : ""}`}>
        <div role="group" aria-label={`${label} clips`} className="flex flex-wrap gap-2">
          {clips.map((c, i) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === current}
              aria-label={`Play clip ${i + 1}`}
              onClick={() => setPos(order.indexOf(c))}
              className={`relative overflow-hidden border-2 ${vertical ? "h-20 w-12" : "h-14 w-24"} ${c === current ? "border-burn" : "border-transparent opacity-60 hover:opacity-100"}`}
            >
              <Image src={posterSrc(c)} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => setSound(!sound)} aria-pressed={sound} className="min-h-11 rounded-full border border-bone/40 px-5 font-semibold hover:border-bone">
            {sound ? "Sound on" : "Sound off"}
          </button>
          <button
            type="button"
            onClick={() => {
              setOrder(shuffled(clips));
              setPos(0);
            }}
            className="min-h-11 rounded-full bg-burn px-5 font-bold text-black hover:bg-bone"
          >
            Shuffle
          </button>
        </div>
      </div>
    </div>
  );
}
