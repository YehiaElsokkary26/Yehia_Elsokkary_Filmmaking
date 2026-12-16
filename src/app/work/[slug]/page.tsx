import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/CaseStudy";
import FilmStage from "@/components/FilmStage";
import Gallery from "@/components/Gallery";
import Showroom from "@/components/Showroom";
import { StillStrip } from "@/components/Marquee";
import { coverOf, getProject, getSection, nextProject, posterSrc, projects, videoSrc, type Project } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const cover = coverOf(p);
  return {
    title: p.title,
    description: p.summary,
    openGraph: { images: [typeof cover === "string" ? cover : cover.src] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const section = getSection(project.section)!;
  const next = nextProject(project);

  if (project.sideBySide) return <FilmsProject project={project} sectionSlug={section.slug} sectionName={section.name} next={next} />;

  if (project.lookbook) return <CampaignProject project={project} sectionSlug={section.slug} sectionName={section.name} next={next} />;

  if (project.showroom) return <LookbookProject project={project} sectionSlug={section.slug} sectionName={section.name} next={next} />;

  return (
    <article>
      {project.videos ? <FilmHeader project={project} /> : project.magazine ? <CoverPage project={project} /> : <StillsHeader project={project} />}

      <div className="mx-auto max-w-[1800px] px-4 sm:px-10">
        <section className="flex flex-wrap gap-x-24 gap-y-10 pt-28">
          <p className="max-w-[24ch] flex-[2_1_520px] font-serif text-[clamp(32px,3.6vw,56px)] leading-[1.12]">
            {project.caseStudy ? project.summary : (project.description ?? project.summary)}
          </p>
          <dl className="grid flex-[1_1_300px] grid-cols-[auto_1fr] content-start gap-x-7 gap-y-3.5 border-t-2 border-burn pt-5 text-lg">
            <dt className="text-dim">Section</dt>
            <dd><Link href={`/${section.slug}`} className="underline decoration-burn underline-offset-4">{section.name}</Link></dd>
            {project.client && project.client !== project.title && (<><dt className="text-dim">Client</dt><dd>{project.client}</dd></>)}
            {project.year && (<><dt className="text-dim">Year</dt><dd>{project.year}</dd></>)}
            <dt className="text-dim">Role</dt>
            <dd>{project.role}</dd>
            {project.credits?.map((c) => (
              <Fragment key={c.role}>
                <dt className="text-dim">{c.role}</dt>
                <dd className="flex flex-wrap gap-x-3">
                  {c.handles.map((h) => (
                    <a key={h} href={`https://www.instagram.com/${h}/`} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4">
                      @{h}
                    </a>
                  ))}
                </dd>
              </Fragment>
            ))}
          </dl>
        </section>

        {project.frames && (
          <section aria-label="Stills" className="grid grid-cols-1 gap-3 pt-20 sm:grid-cols-2 lg:grid-cols-3">
            {project.frames.map((img, i) => (
              <Image
                key={img.src}
                src={img}
                alt={`${project.title}, still ${i + 1} from the film`}
                placeholder="blur"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full"
              />
            ))}
          </section>
        )}

        {project.caseStudy && <CaseStudy study={project.caseStudy} title={project.title} />}

        {process.env.NODE_ENV === "development" && project.todo && (
          <p className="mt-10 border-l-2 border-burn pl-4 text-burn">To do: {project.todo}</p>
        )}

        {project.stills && (
          <section aria-label="Photographs" className="pt-28">
            <Gallery title={project.title} stills={project.stills} whole={project.magazine} />
          </section>
        )}

        {project.sets?.map((set) => (
          <section key={set.name} aria-label={set.name} className="pt-28">
            <h2 className="display text-[clamp(48px,7vw,112px)] italic leading-[0.95] text-burn">{set.name}</h2>
            <p className="mb-10 mt-4 max-w-[46ch] text-xl text-bone/80">{set.line}</p>
            <Gallery title={set.name} stills={set.stills} />
          </section>
        ))}
      </div>

      {project.stills && !project.magazine && (
        <div className="mt-28">
          <StillStrip images={project.stills.map((s) => s.img)} height={220} label="Every frame" />
        </div>
      )}

      {next && next.slug !== project.slug && (
        <nav aria-label="Next project" className="mx-auto mt-32 max-w-[1800px] px-4 sm:px-10">
          <Link href={`/work/${next.slug}`} data-cursor={next.videos ? "Play" : "View"} className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-7">
            <span className="text-dim">Next in {section.name}</span>
            <span className="display text-[clamp(64px,12vw,200px)] italic">{next.title}</span>
          </Link>
        </nav>
      )}
    </article>
  );
}

function FilmHeader({ project }: { project: Project }) {
  // A film that comes with its own photo set is labelled with the film’s name.
  const badge = project.slug === "dalal" ? "Official selection, Lift-Off Global Network Sessions 2026" : project.sets ? (project.videos?.[0]?.title ?? project.client) : project.client;
  return (
    <FilmStage
      title={project.title}
      badge={badge}
      summary={project.summary}
      cover={project.cover}
      films={project.videos!.map((v) => ({ ...v, src: videoSrc(v.id), poster: posterSrc(v.id) }))}
    />
  );
}

/** Photo sets: the title set huge with the first photograph overlapping it. */
function StillsHeader({ project }: { project: Project }) {
  const first = project.stills?.[0]?.img ?? project.cover!;
  const count = project.stills?.length ?? project.sets?.reduce((n, x) => n + x.stills.length, 0) ?? 0;
  return (
    <section className="relative overflow-hidden px-4 pt-28 sm:px-10 sm:pt-32">
      <h1
        className={`display relative z-[1] tracking-[-0.05em] ${
          project.title.length > 10 ? "text-[clamp(64px,11vw,190px)] leading-[0.85]" : "text-[clamp(110px,26vw,440px)] leading-[0.75]"
        }`}
      >
        <span className="rise">{project.title}</span>
      </h1>
      <div data-cursor="View" className="relative z-[2] ml-auto -mt-[12%] w-full max-w-[640px] shadow-[0_40px_90px_rgba(0,0,0,0.7)] md:mr-[8%] md:w-[44%]">
        <Image src={first} alt={`${project.title}, cover`} priority placeholder="blur" sizes="(min-width: 768px) 44vw, 100vw" className="h-auto w-full" />
      </div>
      <div className="relative z-[3] mt-10 max-w-[380px] md:-mt-64">
        <p className="font-serif text-[clamp(26px,2.4vw,34px)] italic leading-tight">{project.summary}</p>
        <p className="mt-4 text-dim">{count} photographs by Yehia Elsokkary</p>
      </div>
    </section>
  );
}

/** A two-part fashion project: the vertical lookbook, then the landscape showroom. */
function LookbookProject({ project, sectionSlug, sectionName, next }: { project: Project; sectionSlug: string; sectionName: string; next: Project }) {
  const lookbook = project.videos![0];
  return (
    <article className="mx-auto max-w-[1800px] px-4 pt-28 sm:px-10 sm:pt-36">
      <h1 className="display text-[clamp(64px,13vw,230px)] leading-[0.85]">
        <span className="rise">Making </span>
        <span className="rise rise-2 display-i">History</span>
      </h1>

      <section aria-labelledby="lookbook" className="grid items-start gap-x-20 gap-y-10 pt-14 lg:grid-cols-[minmax(0,460px)_1fr]">
        <video
          src={videoSrc(lookbook.id)}
          poster={posterSrc(lookbook.id)}
          controls
          playsInline
          preload="metadata"
          aria-label={`${project.title}, The Lookbook`}
          className="aspect-[9/16] w-full max-w-[460px] bg-black"
        />
        <div>
          <p className="max-w-[20ch] font-serif text-[clamp(32px,3.6vw,56px)] leading-[1.12]">{project.summary}</p>
          <h2 id="lookbook" className="display mt-14 text-[clamp(44px,6vw,96px)] italic text-burn">The Lookbook</h2>
          <dl className="mt-8 grid max-w-xl grid-cols-[auto_1fr] gap-x-7 gap-y-3.5 border-t-2 border-burn pt-5 text-lg">
            <dt className="text-dim">Section</dt>
            <dd><Link href={`/${sectionSlug}`} className="underline decoration-burn underline-offset-4">{sectionName}</Link></dd>
            <dt className="text-dim">Year</dt>
            <dd>{project.year}</dd>
            <dt className="text-dim">My role</dt>
            <dd>{project.role}</dd>
          </dl>
        </div>
      </section>

      <section aria-labelledby="showroom" className="pt-32">
        <h2 id="showroom" className="display mb-8 text-[clamp(56px,9vw,150px)] italic text-burn">The Showroom</h2>
        <Showroom title={project.title} clips={project.showroom!} />
      </section>

      <section aria-label="Stills" className="grid grid-cols-1 gap-3 pt-24 sm:grid-cols-2 lg:grid-cols-3">
        {project.frames?.map((img, i) => (
          <Image key={img.src} src={img} alt={`${project.title}, still ${i + 1}`} placeholder="blur" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
        ))}
      </section>

      <nav aria-label="Next project" className="mt-32">
        <Link href={`/work/${next.slug}`} data-cursor={next.videos ? "Play" : "View"} className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-7">
          <span className="text-dim">Next in {sectionName}</span>
          <span className="display text-[clamp(64px,12vw,200px)] italic">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}

/** Magazine-style photo stories open on their cover, shown whole. */
function CoverPage({ project }: { project: Project }) {
  return (
    <section className="mx-auto max-w-[900px] px-4 pt-28 sm:pt-32">
      <h1 className="sr-only">{project.title}</h1>
      <Image src={project.cover!} alt={`${project.title}, magazine cover directed by Yehia Elsokkary`} priority placeholder="blur" sizes="(min-width: 900px) 870px, 100vw" className="h-auto w-full" />
    </section>
  );
}

/** One campaign made of several vertical films, all on the same page. */
function FilmsProject({ project, sectionSlug, sectionName, next }: { project: Project; sectionSlug: string; sectionName: string; next: Project }) {
  return (
    <article className="mx-auto max-w-[1500px] px-4 pt-28 sm:px-10 sm:pt-36">
      <p className="font-semibold text-burn">{project.client}</p>
      <h1 className="display mt-3 text-[clamp(56px,10vw,170px)] leading-[0.9]">
        <span className="rise">{project.title}</span>
      </h1>
      <div className="mt-8 flex flex-wrap items-start justify-between gap-x-16 gap-y-6">
        <p className="max-w-[34ch] font-serif text-[clamp(24px,2.4vw,36px)] leading-snug">{project.summary}</p>
        <dl className="grid grid-cols-[auto_1fr] content-start gap-x-7 gap-y-3 border-t-2 border-burn pt-5 text-lg">
          <dt className="text-dim">Section</dt>
          <dd><Link href={`/${sectionSlug}`} className="underline decoration-burn underline-offset-4">{sectionName}</Link></dd>
          <dt className="text-dim">My role</dt>
          <dd>{project.role}</dd>
        </dl>
      </div>

      <ul className="mt-16 grid gap-x-5 gap-y-12 md:grid-cols-3">
        {project.videos!.map((v) => (
          <li key={v.id}>
            <video
              src={videoSrc(v.id)}
              poster={posterSrc(v.id)}
              controls
              playsInline
              preload="metadata"
              aria-label={`${project.title}, ${v.title}`}
              className="mx-auto aspect-[9/16] w-full max-w-[460px] bg-black"
            />
            <h2 className="mt-4 font-serif text-2xl font-extrabold">{v.title}</h2>
          </li>
        ))}
      </ul>

      <nav aria-label="Next project" className="mt-32">
        <Link href={`/work/${next.slug}`} data-cursor={next.videos ? "Play" : "View"} className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-7">
          <span className="text-dim">Next in {sectionName}</span>
          <span className="display text-[clamp(64px,12vw,200px)] italic">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}

/** A campaign with main films on top and a shuffled player of short clips under them. */
function CampaignProject({ project, sectionSlug, sectionName, next }: { project: Project; sectionSlug: string; sectionName: string; next: Project }) {
  const book = project.lookbook!;
  return (
    <article className="mx-auto max-w-[1800px] px-4 pt-28 sm:px-10 sm:pt-36">
      <p className="font-semibold text-burn">{project.client}</p>
      <h1 className="display mt-3 text-[clamp(56px,11vw,190px)] leading-[0.88]">
        <span className="rise">{project.title}</span>
      </h1>
      <div className="mt-8 flex flex-wrap items-start justify-between gap-x-16 gap-y-6">
        <p className="max-w-[30ch] font-serif text-[clamp(24px,2.4vw,36px)] leading-snug">{project.summary}</p>
        <dl className="grid grid-cols-[auto_1fr] content-start gap-x-7 gap-y-3 border-t-2 border-burn pt-5 text-lg">
          <dt className="text-dim">Section</dt>
          <dd><Link href={`/${sectionSlug}`} className="underline decoration-burn underline-offset-4">{sectionName}</Link></dd>
          <dt className="text-dim">Client</dt>
          <dd>{project.client}</dd>
          <dt className="text-dim">My role</dt>
          <dd>{project.role}</dd>
        </dl>
      </div>

      <section aria-label="The films" className="grid items-start gap-x-8 gap-y-14 pt-16 lg:grid-cols-[4fr_5fr]">
        {project.videos!.map((v) => (
          <figure key={v.id}>
            <video
              src={videoSrc(v.id)}
              poster={posterSrc(v.id)}
              controls
              playsInline
              preload="metadata"
              aria-label={`${project.title}, ${v.title}`}
              className="h-auto w-full bg-black"
            />
            <figcaption className="mt-4 font-serif text-2xl font-extrabold">{v.title}</figcaption>
          </figure>
        ))}
      </section>

      <section aria-labelledby="lookbook" className="pt-32">
        <h2 id="lookbook" className="display mb-8 text-center text-[clamp(56px,9vw,150px)] italic text-burn">{book.name}</h2>
        <Showroom title={project.title} clips={book.clips} label={book.name} vertical keepFirst />
      </section>

      <nav aria-label="Next project" className="mt-32">
        <Link href={`/work/${next.slug}`} data-cursor={next.videos ? "Play" : "View"} className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-7">
          <span className="text-dim">Next in {sectionName}</span>
          <span className="display text-[clamp(64px,12vw,200px)] italic">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
