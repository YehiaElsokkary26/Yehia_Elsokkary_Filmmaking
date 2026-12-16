import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClientMarquee } from "@/components/Marquee";
import portrait from "@/content/images/yehia-portrait.webp";
import { clients } from "@/content/projects";

export const metadata: Metadata = { title: "About" };

const roles = [
  ["Creative director", "Concepts and the look of a campaign"],
  ["Art director", "Sets, styling and color on set"],
  ["Director", "Campaigns, brand films, music videos"],
  ["Cinematographer", "Documentary and fashion"],
  ["Editor & colorist", "From rough cut to final grade"],
  ["Photographer", "Editorials, bands, lookbooks"],
];

export default function About() {
  return (
    <>
      {/* The name layered around the portrait: "Yehia" behind, "Elsokkary" in front */}
      <section aria-label="Portrait" className="relative overflow-hidden pt-24">
        <div className="leak" aria-hidden="true" />
        <h1 aria-label="Yehia Elsokkary" className="display relative z-[1] text-center text-[clamp(120px,22vw,360px)] leading-[0.8] tracking-[-0.05em]">
          <span className="rise">Yehia</span>
        </h1>
        <div className="relative z-[2] mx-auto -mt-[6vw] w-[min(440px,72vw)]">
          <Image src={portrait} alt="Yehia Elsokkary" priority placeholder="blur" sizes="440px" className="aspect-[440/620] h-auto w-full object-cover contrast-[1.15] grayscale" />
        </div>
        <p aria-hidden="true" className="display-i relative z-[3] -mt-[13vw] text-center text-[clamp(84px,17vw,280px)] leading-[0.8] tracking-[-0.04em]">
          <span className="rise rise-2">Elsokkary</span>
        </p>
      </section>

      <div className="mx-auto max-w-[1800px] px-4 sm:px-10">
        <section className="flex flex-wrap gap-x-24 gap-y-10 pt-24">
          <p className="max-w-[22ch] flex-[2_1_520px] font-serif text-[clamp(32px,3.8vw,60px)] leading-[1.1]">
            I creative direct and shoot campaigns and fashion for brands, and I usually cut and grade them myself.
          </p>
          <div className="max-w-[460px] flex-[1_1_340px] text-[19px] text-bone/80">
            <p>From a beanie brand’s comedy series to a swimwear teaser or a food truck at suhoor, I like work with an idea in it.</p>
            <p className="mt-4">I also make films of my own: Dalal was selected for Lift-Off Global Network Sessions in 2026.</p>
          </div>
        </section>

        <section aria-labelledby="roles" className="pt-36">
          <h2 id="roles" className="mb-3 text-lg font-semibold text-burn">On set I’m the</h2>
          <ul className="border-b border-line">
            {roles.map(([r, d]) => (
              <li key={r} className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-line py-5">
                <span className="display text-[clamp(48px,7vw,112px)] leading-[0.95] transition-colors group-hover:italic group-hover:text-burn">{r}</span>
                <span className="text-lg text-bone/75">{d}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="clients" className="mt-36">
        <h2 id="clients" className="mx-4 mb-5 text-lg font-semibold text-burn sm:mx-10">Worked with</h2>
        <ClientMarquee names={clients} />
      </section>

      <section className="px-4 pt-36 text-center sm:px-10">
        <Link href="/contact" className="display inline-block text-[clamp(72px,12vw,200px)] leading-[0.85]">
          Book a <span className="display-i">shoot.</span>
        </Link>
      </section>
    </>
  );
}
