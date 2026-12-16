import Image from "next/image";
import Link from "next/link";
import AutoVideo from "./AutoVideo";
import type { BrandHub } from "@/content/brands";
import { coverOf, getProject, posterSrc, previewSrc } from "@/content/projects";

/** Each brand as its own block, with its sub-sections (for example Lookbooks and Reels). */
export default function BrandHubs({ hubs }: { hubs: BrandHub[] }) {
  return (
    <div className="pt-16">
      <nav aria-label="Brands" className="flex flex-wrap gap-2.5">
        {hubs.map((h) => (
          <a key={h.slug} href={`#${h.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-bone/35 px-5 font-semibold hover:border-burn">
            {h.name}
          </a>
        ))}
      </nav>

      {hubs.map((hub) => (
        <section key={hub.slug} id={hub.slug} aria-label={hub.name} className="scroll-mt-6 border-b border-line py-14">
          <h2 className="display text-[clamp(52px,8vw,130px)] leading-[0.95]">{hub.name}</h2>

          {hub.groups.length === 0 && <Soon />}

          {hub.groups.map((group) => (
            <div key={group.name} className="pt-10">
              <h3 className="font-serif text-[clamp(28px,3vw,44px)] italic text-burn">{group.name}</h3>
              {group.projects.length === 0 ? (
                <Soon />
              ) : (
                <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 xl:grid-cols-4">
                  {group.projects.flatMap((slug) => {
                    const p = getProject(slug)!;
                    // A campaign with several films gets one tile per film.
                    const films = p.videos && p.videos.length > 1 ? p.videos : [p.videos?.[0]];
                    return films.map((video, i) => (
                      <li key={`${slug}-${i}`}>
                        <Link href={`/work/${slug}`} data-cursor={video ? "Play" : "View"} className="group block">
                          <span className={`relative block overflow-hidden bg-sheet ${video?.vertical ? "aspect-[9/16]" : "aspect-[4/3]"}`}>
                            {video ? (
                              <AutoVideo src={previewSrc(video.id)} poster={posterSrc(video.id)} className="absolute inset-0 h-full w-full object-cover" />
                            ) : (
                              <Image src={coverOf(p)} alt="" fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
                            )}
                          </span>
                          <span className="mt-3 block font-serif text-2xl font-extrabold group-hover:italic group-hover:text-burn">
                            {films.length > 1 ? video!.title : p.title}
                          </span>
                        </Link>
                      </li>
                    ));
                  })}
                </ul>
              )}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

function Soon() {
  return <p className="mt-4 text-lg text-dim">New work coming soon.</p>;
}
