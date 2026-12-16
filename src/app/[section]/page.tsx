import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AutoVideo from "@/components/AutoVideo";
import BrandHubs from "@/components/BrandHubs";
import ProjectRows, { type Row } from "@/components/ProjectRows";
import { hubsOn, shownInHubs } from "@/content/brands";
import Texture from "@/components/Texture";
import { coverOf, getSection, nextSection, previewSrc, projectsIn, sections } from "@/content/projects";

export function generateStaticParams() {
  return sections.map((s) => ({ section: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const section = getSection((await params).section);
  return section ? { title: section.name, description: section.intro } : {};
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const section = getSection((await params).section);
  if (!section) notFound();
  const next = nextSection(section.slug);

  const hubs = hubsOn(section.slug);
  const inHubs = shownInHubs(section.slug);
  const rows: Row[] = projectsIn(section.slug).filter((p) => !inHubs.has(p.slug)).map((p) => ({
    slug: p.slug,
    title: p.title,
    meta: [p.client !== p.title ? p.client : null, p.year, p.videos && p.videos.length > 1 ? `${p.videos.length} films` : null]
      .filter(Boolean)
      .join(", ") || p.role,
    summary: p.summary,
    kind: p.kind,
    cover: coverOf(p),
    preview: p.videos?.[0] ? previewSrc(p.videos[0].id) : undefined,
    isFilm: Boolean(p.videos),
    whole: p.magazine,
  }));

  return (
    <>
      <section className="relative h-[78svh] min-h-[560px] overflow-hidden">
        <AutoVideo src={`/media/hero/${section.slug}.mp4`} poster={`/media/hero/${section.slug}.jpg`} className="absolute inset-0 h-full w-full object-cover brightness-[0.65]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
        <Texture />
        <div className="absolute inset-x-4 bottom-8 z-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-6 sm:inset-x-10 sm:bottom-9">
          <h1 className="display text-[clamp(84px,17vw,280px)] leading-[0.8] tracking-[-0.04em]">
            <span className="rise">{section.title[0]}</span>
            <span className="rise rise-2 display-i">{section.title[1]}</span>
          </h1>
          <p className="max-w-[36ch] text-[17px] sm:text-[19px]">{section.intro}</p>
        </div>
      </section>

      <div className="mx-auto max-w-[1800px] px-4 sm:px-10">
        {hubs.length > 0 && <BrandHubs hubs={hubs} />}
        <ProjectRows rows={rows} />

        <nav aria-label="Next reel" className="mt-24 border-t border-line pt-7">
          <Link href={`/${next.slug}`} className="flex flex-wrap items-end justify-between gap-4">
            <span className="text-dim">Next reel</span>
            <span className="display text-[clamp(64px,12vw,200px)] italic">{next.name}</span>
          </Link>
        </nav>
      </div>
    </>
  );
}
