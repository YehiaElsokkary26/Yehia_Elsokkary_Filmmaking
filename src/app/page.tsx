import Image from "next/image";
import Link from "next/link";
import AutoVideo from "@/components/AutoVideo";
import ReelHero from "@/components/ReelHero";
import WorkFinder, { type Card } from "@/components/WorkFinder";
import { ClientMarquee, StillStrip } from "@/components/Marquee";
import { brandWork, clients, coverOf, getProject, previewSrc, type Project } from "@/content/projects";
import history6 from "@/content/images/history-6.webp";

/** Which jobs each project is an example of. */
const wantsFor = (p: Project) =>
  [
    "All brand work",
    p.kind === "Campaigns" ? "Campaigns" : null,
    p.section === "fashion" ? "Fashion films" : null,
    /creative director/i.test(p.role) ? "Creative direction" : null,
    p.videos?.some((v) => v.vertical) ? "Vertical for social" : null,
    p.kind === "Brand films" ? "Brand films" : null,
  ].filter((w): w is string => Boolean(w));

const WANTS = ["All brand work", "Campaigns", "Fashion films", "Creative direction", "Vertical for social", "Brand films", "Music video"];

const SERVICES = [
  ["Creative direction", "Concept, casting, styling direction and the look of the whole campaign.", "/work/making-history"],
  ["Campaign films", "Directed, shot, edited and graded, from teaser to multi-part series.", "/work/klean-swim"],
  ["Fashion & lookbooks", "Editorial and studio photography for collections and drops.", "/work/fashion-editorials"],
  ["Vertical for social", "Films framed for Reels and TikTok, not cropped as an afterthought.", "/work/ameto"],
  ["Filmmaking & documentaries", "Short films and documentaries, from the first idea to the final cut.", "/filmmaking"],
] as const;

export default function Home() {
  const music = getProject("8-planets-cold")!;
  // Only films at the top of the page; photo stories have their own block further down.
  const cards: Card[] = [...brandWork.filter((p) => p.videos), music].map((p) => ({
    slug: p.slug,
    title: p.title,
    meta: p.client && p.client !== p.title ? p.client : p.section === "fashion" ? "Fashion" : "",
    cover: coverOf(p),
    preview: p.videos?.[0] ? previewSrc(p.videos[0].id) : undefined,
    whole: p.magazine,
    // The music video only appears under its own filter.
    wants: p === music ? ["Music video"] : wantsFor(p),
  }));
  const photoStories = brandWork.filter((p) => !p.videos || (p.sets && p.cover));
  const strip = brandWork.filter((p) => !p.magazine).flatMap(
    (p) => p.frames?.slice(0, 3) ?? p.sets?.flatMap((x) => x.stills.slice(1, 3).map((s) => s.img)) ?? p.stills?.slice(1, 4).map((s) => s.img) ?? [],
  );
  const homeClients = clients.filter((c) => c !== "NIVI" && c !== "Novel Wear");

  return (
    <>
      <ReelHero />

      <section aria-labelledby="clients" className="pt-1">
        <h2 id="clients" className="sr-only">Brands I’ve worked with</h2>
        <ClientMarquee names={homeClients} />
      </section>

      <WorkFinder cards={cards} wants={WANTS} />

      {/* The latest campaign, shown large */}
      <section aria-labelledby="latest" className="mx-auto max-w-[1800px] px-4 pt-36 sm:px-10">
        <p className="font-semibold text-burn">New: creative direction</p>
        <h2 id="latest" className="display mt-3 text-[clamp(52px,9vw,150px)] leading-[0.9]">
          Making <span className="display-i">History</span>
        </h2>
        <div className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-[3fr_2fr]">
          <Link href="/work/making-history" data-cursor="Play" className="relative block aspect-[4/3] overflow-hidden bg-sheet">
            <AutoVideo src="/media/hero/fashion.mp4" poster="/media/hero/fashion.jpg" className="absolute inset-0 h-full w-full object-cover" />
            <span className="sr-only">Watch Making History</span>
          </Link>
          <div className="self-center text-lg">
            <p className="font-serif text-[clamp(26px,2.6vw,38px)] italic leading-snug">Celebrating Egypt’s success in the World Cup.</p>
            <p className="mt-5">Two parts: The Lookbook, a vertical film, and The Showroom, a set of landscape scenes.</p>
            <p className="mt-3 text-dim">Creative director, director, DOP, art director, editor, colorist</p>
            <Link href="/work/making-history" className="mt-7 inline-flex min-h-14 items-center rounded-full bg-bone px-7 font-bold text-black hover:bg-burn hover:text-black">
              See the project
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="photography" className="mx-auto max-w-[1800px] px-4 pt-36 sm:px-10">
        <h2 id="photography" className="display text-[clamp(48px,7vw,112px)] leading-[0.92]">
          Photo <span className="display-i">stories</span>
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
          {photoStories.map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`} data-cursor="View" className="group block">
                <span className="relative block aspect-[2/3] overflow-hidden bg-sheet">
                  <Image src={p.cover!} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 17vw, (min-width: 768px) 33vw, 50vw" className={`${p.magazine ? "object-contain" : "object-cover"} transition duration-700 group-hover:scale-105`} />
                </span>
                <span className="mt-3 block font-serif text-2xl font-extrabold group-hover:italic group-hover:text-burn">{p.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-36">
        <StillStrip images={strip} label="Fashion stills" />
      </div>

      <section aria-labelledby="services" className="mx-auto max-w-[1800px] px-4 pt-32 sm:px-10">
        <h2 id="services" className="display text-[clamp(48px,7vw,112px)] leading-[0.92]">
          Hire me <span className="display-i">for</span>
        </h2>
        <ul className="mt-10 border-b border-line">
          {SERVICES.map(([name, line, href]) => (
            <li key={name} className="border-t border-line">
              <Link href={href} className="group flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 py-6">
                <span className="display text-[clamp(36px,4.5vw,72px)] leading-none group-hover:italic">{name}</span>
                <span className="max-w-[46ch] text-lg text-bone/75">{line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-[1800px] items-end gap-10 px-4 pt-40 sm:px-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <Link href="/contact" className="display block text-[clamp(72px,13vw,220px)]">
            Let’s shoot
            <br />
            <span className="display-i">your drop.</span>
          </Link>
        </div>
        <Image src={history6} alt="Still from Making History" placeholder="blur" sizes="(min-width: 1024px) 30vw, 100vw" className="h-auto w-full" />
      </section>
    </>
  );
}
