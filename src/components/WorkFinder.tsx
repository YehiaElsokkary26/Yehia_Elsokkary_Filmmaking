"use client";

import type { StaticImageData } from "next/image";
import AutoVideo from "./AutoVideo";
import Link from "next/link";
import { useState } from "react";

export type Card = {
  slug: string;
  title: string;
  meta: string;
  cover: StaticImageData | string;
  preview?: string;
  wants: string[];
  whole?: boolean;
};

/** "What do you want to see?": a brand picks the kind of job and only that work is shown. */
export default function WorkFinder({ cards, wants }: { cards: Card[]; wants: string[] }) {
  const [want, setWant] = useState(wants[0]);
  const shown = cards.filter((c) => c.wants.includes(want));

  return (
    <section id="work" aria-labelledby="find" className="mx-auto max-w-[1800px] scroll-mt-6 px-4 pt-24 sm:px-10 sm:pt-32">
      <h2 id="find" className="display text-[clamp(48px,7vw,112px)] leading-[0.92]">
        What do you want <span className="display-i">to see?</span>
      </h2>
      <div role="group" aria-label="Kind of work" className="mt-8 flex flex-wrap gap-2.5">
        {wants.map((w) => (
          <button
            key={w}
            type="button"
            aria-pressed={want === w}
            onClick={() => setWant(w)}
            className={`min-h-11 rounded-full border px-5 font-semibold ${want === w ? "border-burn bg-burn text-black" : "border-bone/35 hover:border-bone"}`}
          >
            {w}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">{`${shown.length} projects shown for ${want}`}</p>
      <ul className="mt-10 grid gap-x-5 gap-y-12 md:grid-cols-2">
        {shown.map((c) => (
          <li key={c.slug}>
            <WorkCard card={c} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function WorkCard({ card }: { card: Card }) {
  return (
    <Link href={`/work/${card.slug}`} data-cursor="Play" className="group block">
      <span className="relative block aspect-[4/3] overflow-hidden bg-sheet">
        {card.preview && (
          <AutoVideo
            src={card.preview}
            poster={card.preview.replace("/previews/", "/posters/").replace(".mp4", ".jpg")}
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        )}
      </span>
      <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6">
        <span className="font-serif text-[clamp(28px,3vw,44px)] font-extrabold leading-tight tracking-tight group-hover:italic group-hover:text-burn">
          {card.title}
        </span>
        <span className="text-dim">{card.meta}</span>
      </span>
    </Link>
  );
}
