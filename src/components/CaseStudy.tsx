import Image from "next/image";
import type { CaseStudy as Study } from "@/content/projects";

/**
 * The story behind a job, for a brand deciding whether to hire: brief, idea, what was done, what was made,
 * then results and a client quote only when real ones have been added to the content file.
 */
export default function CaseStudy({ study, title }: { study: Study; title: string }) {
  const steps = [
    ["The brief", study.brief],
    ["The idea", study.idea],
    ["What I did", study.did],
    ["What was made", study.made],
    ["The result", study.result],
  ].filter((s): s is [string, string] => Boolean(s[1]));

  const missing = [!study.result && "a result (views, sales, growth)", !study.quote && "a client quote", !study.bts && "behind-the-scenes photos"]
    .filter(Boolean)
    .join(", ");

  return (
    <section aria-label={`${title} case study`} className="pt-24">
      <ol className="border-b border-line">
        {steps.map(([name, text]) => (
          <li key={name} className="grid gap-x-16 gap-y-3 border-t border-line py-9 md:grid-cols-[2fr_3fr]">
            <h2 className="display text-[clamp(36px,4.5vw,72px)] italic leading-none text-burn">{name}</h2>
            <p className="max-w-[38ch] font-serif text-[clamp(24px,2.4vw,34px)] leading-snug">{text}</p>
          </li>
        ))}
      </ol>

      {study.quote && (
        <figure className="pt-20">
          <blockquote className="max-w-[24ch] font-serif text-[clamp(32px,4vw,64px)] italic leading-tight">“{study.quote.text}”</blockquote>
          <figcaption className="mt-5 text-dim">{study.quote.by}</figcaption>
        </figure>
      )}

      {study.frames && (
        <ul className="grid grid-cols-2 gap-3 pt-20 md:grid-cols-3 xl:grid-cols-6">
          {study.frames.map((img, i) => (
            <li key={img.src}>
              <Image
                src={img}
                alt={`${title}, still ${i + 1} from the film`}
                placeholder="blur"
                sizes="(min-width: 1280px) 16vw, (min-width: 768px) 33vw, 50vw"
                className="h-auto w-full"
              />
            </li>
          ))}
        </ul>
      )}

      {process.env.NODE_ENV === "development" && missing && (
        <p className="mt-10 border-l-2 border-burn pl-4 text-burn">To make this case study stronger, add: {missing}.</p>
      )}
    </section>
  );
}
