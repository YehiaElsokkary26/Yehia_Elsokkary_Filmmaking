"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import AutoVideo from "./AutoVideo";

export type Row = {
  slug: string;
  title: string;
  meta: string;
  summary: string;
  kind?: string;
  cover: StaticImageData | string;
  preview?: string;
  isFilm: boolean;
  /** Show the cover whole instead of cropping it to the card. */
  whole?: boolean;
};

/** Big alternating project rows with filter pills. Hovering a film plays its 4-second muted preview. */
export default function ProjectRows({ rows }: { rows: Row[] }) {
  const kinds = Array.from(new Set(rows.map((r) => r.kind).filter(Boolean))) as string[];
  const [kind, setKind] = useState("All");
  const shown = kind === "All" ? rows : rows.filter((r) => r.kind === kind);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-7">
        {kinds.length > 1 ? (
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2.5">
            {["All", ...kinds].map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={kind === k}
                onClick={() => setKind(k)}
                className={`min-h-11 rounded-full border px-5 font-semibold ${
                  kind === k ? "border-burn bg-burn text-black" : "border-bone/35 hover:border-bone"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        ) : (
          <span />
        )}
        <span className="text-dim">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </span>
      </div>

      <ul>
        {shown.map((r, i) => (
          <li key={r.slug}>
            <RowLink row={r} flip={i % 2 === 1} priority={i < 2} />
          </li>
        ))}
      </ul>
    </>
  );
}

function RowLink({ row, flip, priority }: { row: Row; flip: boolean; priority: boolean }) {
  return (
    <Link
      href={`/work/${row.slug}`}
      data-cursor={row.isFilm ? "Play" : "View"}
      className={`group flex flex-wrap items-center gap-x-16 gap-y-8 border-t border-line py-14 ${flip ? "md:flex-row-reverse" : ""}`}
    >
      <span className="relative block aspect-[16/10] min-w-0 flex-[1_1_520px] overflow-hidden bg-sheet">
        <Image
          src={row.cover}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className={`${row.whole ? "object-contain" : "object-cover"} brightness-75 grayscale transition duration-700 group-hover:scale-105 group-hover:brightness-100 group-hover:grayscale-0`}
        />
        {row.preview && <AutoVideo src={row.preview} poster={row.preview.replace("/previews/", "/posters/").replace(".mp4", ".jpg")} className="absolute inset-0 h-full w-full object-cover" />}
      </span>
      <span className="block min-w-0 flex-[1_1_400px]">
        <span className="block text-dim">{row.meta}</span>
        <span className="display mt-2 block text-[clamp(52px,6.5vw,108px)] leading-[0.9] transition-colors group-hover:italic group-hover:text-burn">
          {row.title}
        </span>
        <span className="mt-4 block max-w-[42ch] text-lg text-bone/80">{row.summary}</span>
        <span className="mt-5 inline-flex items-center gap-3 font-bold">
          {row.isFilm ? "Watch" : "View the set"}
          <svg className="transition-transform duration-300 group-hover:translate-x-3" width="30" height="16" viewBox="0 0 30 16" aria-hidden="true">
            <path d="M0 8h27M21 2l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </span>
      </span>
    </Link>
  );
}
