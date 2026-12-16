"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Still } from "@/content/projects";

/** Off-grid editorial gallery. Every photo opens full screen; arrow keys and Escape work in the viewer. */
export default function Gallery({ title, stills, whole = false }: { title: string; stills: Still[]; whole?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const total = stills.length;

  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus();
  }, []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + total) % total)), [total]);

  useEffect(() => {
    if (open === null) return;
    closeBtn.current?.focus();
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  // A repeating rhythm of spans and offsets so the grid feels laid out by hand.
  const layout = [
    "md:col-span-5 aspect-[4/5]",
    "md:col-span-7 aspect-[7/6] md:mt-36",
    "md:col-start-3 md:col-span-6 aspect-[3/2] md:mt-10",
    "md:col-span-4 aspect-[4/5] md:mt-40",
    "md:col-span-7 aspect-[4/5]",
    "md:col-span-5 aspect-[4/5] md:mt-48",
  ];

  return (
    <>
      <div className={whole ? "grid grid-cols-1 items-start gap-6 sm:grid-cols-2" : "grid grid-cols-1 gap-4 md:grid-cols-12"}>
        {stills.map((s, i) => (
          <button
            key={s.img.src}
            type="button"
            data-cursor="View"
            onClick={(e) => {
              opener.current = e.currentTarget;
              setOpen(i);
            }}
            aria-label={`Open image ${i + 1} of ${total}${s.caption ? `, ${s.caption}` : ""}`}
            className={`group relative block w-full overflow-hidden bg-sheet ${whole ? "" : layout[i % layout.length]}`}
          >
            <Image
              src={s.img}
              alt={`${title}, image ${i + 1}${s.caption ? `: ${s.caption}` : ""}`}
              fill={!whole}
              placeholder="blur"
              sizes={whole ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 768px) 55vw, 100vw"}
              className={`${whole ? "h-auto w-full" : "object-cover"} transition-transform duration-[900ms] group-hover:scale-105`}
            />
            {s.caption && (
              <span className="absolute bottom-3 left-4 translate-y-2 font-serif text-[22px] italic opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {s.caption}
              </span>
            )}
          </button>
        ))}
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={`${title}, image ${open + 1} of ${total}`} className="fixed inset-0 z-[80] flex flex-col bg-black">
          <div className="flex items-center justify-between px-4 py-2 sm:px-6">
            <span className="font-serif text-2xl italic text-burn">
              {title}, {open + 1} of {total}
            </span>
            <button ref={closeBtn} type="button" onClick={close} className="min-h-11 px-4 font-semibold hover:text-burn">
              Close
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image
              key={open}
              src={stills[open].img}
              alt={`${title}, image ${open + 1}`}
              fill
              sizes="100vw"
              placeholder="blur"
              className="zoom-in object-contain"
            />
          </div>
          <div className="flex justify-between px-4 pb-4 pt-2 sm:px-6">
            <button type="button" onClick={() => step(-1)} className="min-h-11 px-4 font-semibold hover:text-burn">
              Previous
            </button>
            <button type="button" onClick={() => step(1)} className="min-h-11 px-4 font-semibold hover:text-burn">
              Next
            </button>
          </div>
        </div>
      )}
    </>
  );
}
